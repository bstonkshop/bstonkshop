// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

interface IBStonkAssetRegistry {
    function isActivePaymentToken(address token) external view returns (bool);
}

contract BStonkShopEscrow is AccessControl, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    bytes32 public constant RESOLVER_ROLE = keccak256("RESOLVER_ROLE");
    uint16 public constant MAX_FEE_BPS = 1_000;

    enum Status {
        None,
        Funded,
        Fulfilled,
        Released,
        Refunded,
        Disputed
    }

    struct Order {
        address buyer;
        address merchant;
        address paymentToken;
        uint256 amount;
        uint256 protocolFee;
        uint64 createdAt;
        uint64 fulfillmentDeadline;
        Status status;
        string metadataURI;
    }

    IBStonkAssetRegistry public immutable registry;
    address public feeRecipient;
    uint16 public protocolFeeBps;
    uint64 public defaultFulfillmentWindow;

    mapping(bytes32 => Order) public orders;

    event OrderCreated(
        bytes32 indexed orderId,
        address indexed buyer,
        address indexed merchant,
        address paymentToken,
        uint256 amount,
        uint256 protocolFee,
        string metadataURI
    );
    event OrderFulfilled(bytes32 indexed orderId, address indexed merchant);
    event OrderReleased(bytes32 indexed orderId, uint256 merchantAmount, uint256 protocolFee);
    event OrderRefunded(bytes32 indexed orderId, address indexed buyer, uint256 amount);
    event OrderDisputed(bytes32 indexed orderId, address indexed openedBy);
    event DisputeResolved(bytes32 indexed orderId, uint256 merchantAmount, uint256 buyerAmount);
    event ProtocolFeeUpdated(uint16 protocolFeeBps);
    event FeeRecipientUpdated(address indexed feeRecipient);
    event DefaultFulfillmentWindowUpdated(uint64 defaultFulfillmentWindow);

    error InvalidAddress();
    error InvalidAmount();
    error UnsupportedPaymentToken();
    error DuplicateOrder();
    error OrderNotFound();
    error InvalidStatus();
    error NotOrderParty();
    error DeadlineActive();
    error FeeTooHigh();

    constructor(
        address registry_,
        address feeRecipient_,
        uint16 protocolFeeBps_,
        uint64 defaultFulfillmentWindow_
    ) {
        if (registry_ == address(0) || feeRecipient_ == address(0)) revert InvalidAddress();
        if (protocolFeeBps_ > MAX_FEE_BPS) revert FeeTooHigh();
        if (defaultFulfillmentWindow_ == 0) revert InvalidAmount();

        registry = IBStonkAssetRegistry(registry_);
        feeRecipient = feeRecipient_;
        protocolFeeBps = protocolFeeBps_;
        defaultFulfillmentWindow = defaultFulfillmentWindow_;

        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(RESOLVER_ROLE, msg.sender);
    }

    function createOrder(
        address merchant,
        address paymentToken,
        uint256 amount,
        string calldata metadataURI,
        bytes32 salt,
        uint64 fulfillmentWindow
    ) external nonReentrant whenNotPaused returns (bytes32 orderId) {
        if (merchant == address(0) || merchant == msg.sender) revert InvalidAddress();
        if (amount == 0) revert InvalidAmount();
        if (!registry.isActivePaymentToken(paymentToken)) revert UnsupportedPaymentToken();

        orderId = keccak256(abi.encode(msg.sender, merchant, paymentToken, amount, metadataURI, salt, block.chainid));
        if (orders[orderId].status != Status.None) revert DuplicateOrder();

        uint256 protocolFee = (amount * protocolFeeBps) / 10_000;
        uint64 window = fulfillmentWindow == 0 ? defaultFulfillmentWindow : fulfillmentWindow;

        orders[orderId] = Order({
            buyer: msg.sender,
            merchant: merchant,
            paymentToken: paymentToken,
            amount: amount,
            protocolFee: protocolFee,
            createdAt: uint64(block.timestamp),
            fulfillmentDeadline: uint64(block.timestamp) + window,
            status: Status.Funded,
            metadataURI: metadataURI
        });

        IERC20(paymentToken).safeTransferFrom(msg.sender, address(this), amount);
        emit OrderCreated(orderId, msg.sender, merchant, paymentToken, amount, protocolFee, metadataURI);
    }

    function markFulfilled(bytes32 orderId) external whenNotPaused {
        Order storage order = _existingOrder(orderId);
        if (msg.sender != order.merchant) revert NotOrderParty();
        if (order.status != Status.Funded) revert InvalidStatus();

        order.status = Status.Fulfilled;
        emit OrderFulfilled(orderId, msg.sender);
    }

    function confirmReceipt(bytes32 orderId) external nonReentrant whenNotPaused {
        Order storage order = _existingOrder(orderId);
        if (msg.sender != order.buyer) revert NotOrderParty();
        if (order.status != Status.Funded && order.status != Status.Fulfilled) revert InvalidStatus();

        _release(orderId, order);
    }

    function claimExpiredRefund(bytes32 orderId) external nonReentrant whenNotPaused {
        Order storage order = _existingOrder(orderId);
        if (msg.sender != order.buyer) revert NotOrderParty();
        if (order.status != Status.Funded) revert InvalidStatus();
        if (block.timestamp <= order.fulfillmentDeadline) revert DeadlineActive();

        order.status = Status.Refunded;
        IERC20(order.paymentToken).safeTransfer(order.buyer, order.amount);
        emit OrderRefunded(orderId, order.buyer, order.amount);
    }

    function openDispute(bytes32 orderId) external whenNotPaused {
        Order storage order = _existingOrder(orderId);
        if (msg.sender != order.buyer && msg.sender != order.merchant) revert NotOrderParty();
        if (order.status != Status.Funded && order.status != Status.Fulfilled) revert InvalidStatus();

        order.status = Status.Disputed;
        emit OrderDisputed(orderId, msg.sender);
    }

    function resolveDispute(bytes32 orderId, uint16 merchantPayoutBps) external nonReentrant onlyRole(RESOLVER_ROLE) {
        if (merchantPayoutBps > 10_000) revert InvalidAmount();
        Order storage order = _existingOrder(orderId);
        if (order.status != Status.Disputed) revert InvalidStatus();

        order.status = merchantPayoutBps == 0 ? Status.Refunded : Status.Released;

        uint256 merchantGross = (order.amount * merchantPayoutBps) / 10_000;
        uint256 buyerAmount = order.amount - merchantGross;
        uint256 fee = (merchantGross * protocolFeeBps) / 10_000;
        uint256 merchantNet = merchantGross - fee;

        if (merchantNet > 0) IERC20(order.paymentToken).safeTransfer(order.merchant, merchantNet);
        if (fee > 0) IERC20(order.paymentToken).safeTransfer(feeRecipient, fee);
        if (buyerAmount > 0) IERC20(order.paymentToken).safeTransfer(order.buyer, buyerAmount);

        emit DisputeResolved(orderId, merchantNet, buyerAmount);
    }

    function releaseByResolver(bytes32 orderId) external nonReentrant onlyRole(RESOLVER_ROLE) {
        Order storage order = _existingOrder(orderId);
        if (order.status != Status.Funded && order.status != Status.Fulfilled) revert InvalidStatus();
        _release(orderId, order);
    }

    function setProtocolFeeBps(uint16 protocolFeeBps_) external onlyRole(DEFAULT_ADMIN_ROLE) {
        if (protocolFeeBps_ > MAX_FEE_BPS) revert FeeTooHigh();
        protocolFeeBps = protocolFeeBps_;
        emit ProtocolFeeUpdated(protocolFeeBps_);
    }

    function setFeeRecipient(address feeRecipient_) external onlyRole(DEFAULT_ADMIN_ROLE) {
        if (feeRecipient_ == address(0)) revert InvalidAddress();
        feeRecipient = feeRecipient_;
        emit FeeRecipientUpdated(feeRecipient_);
    }

    function setDefaultFulfillmentWindow(uint64 defaultFulfillmentWindow_) external onlyRole(DEFAULT_ADMIN_ROLE) {
        if (defaultFulfillmentWindow_ == 0) revert InvalidAmount();
        defaultFulfillmentWindow = defaultFulfillmentWindow_;
        emit DefaultFulfillmentWindowUpdated(defaultFulfillmentWindow_);
    }

    function pause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _pause();
    }

    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }

    function _release(bytes32 orderId, Order storage order) private {
        order.status = Status.Released;

        uint256 merchantAmount = order.amount - order.protocolFee;
        IERC20(order.paymentToken).safeTransfer(order.merchant, merchantAmount);
        if (order.protocolFee > 0) IERC20(order.paymentToken).safeTransfer(feeRecipient, order.protocolFee);

        emit OrderReleased(orderId, merchantAmount, order.protocolFee);
    }

    function _existingOrder(bytes32 orderId) private view returns (Order storage order) {
        order = orders[orderId];
        if (order.status == Status.None) revert OrderNotFound();
    }
}

