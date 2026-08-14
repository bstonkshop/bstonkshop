const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("bStonkShop contracts", function () {
  async function deployFixture() {
    const [owner, buyer, merchant, feeRecipient, resolver] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("MockERC20");
    const token = await Token.deploy("Backed NVIDIA", "bNVDA", 18);
    await token.deployed();

    const Registry = await ethers.getContractFactory("BStonkAssetRegistry");
    const registry = await Registry.deploy();
    await registry.deployed();

    await registry.registerAsset(
      ethers.utils.formatBytes32String("bNVDA"),
      "bNVDA",
      token.address,
      ethers.constants.AddressZero,
      18,
      10500
    );

    const Escrow = await ethers.getContractFactory("BStonkShopEscrow");
    const escrow = await Escrow.deploy(registry.address, feeRecipient.address, 100, 7 * 24 * 60 * 60);
    await escrow.deployed();
    await escrow.grantRole(await escrow.RESOLVER_ROLE(), resolver.address);

    await token.mint(buyer.address, ethers.utils.parseEther("100"));
    await token.connect(buyer).approve(escrow.address, ethers.utils.parseEther("100"));

    return { owner, buyer, merchant, feeRecipient, resolver, token, registry, escrow };
  }

  it("creates and releases an order", async function () {
    const { buyer, merchant, feeRecipient, token, escrow } = await deployFixture();
    const amount = ethers.utils.parseEther("10");

    const tx = await escrow
      .connect(buyer)
      .createOrder(merchant.address, token.address, amount, "ipfs://order-1", ethers.utils.id("order-1"), 0);
    const receipt = await tx.wait();
    const event = receipt.events.find((entry) => entry.event === "OrderCreated");
    const orderId = event.args.orderId;

    await escrow.connect(merchant).markFulfilled(orderId);
    await escrow.connect(buyer).confirmReceipt(orderId);

    expect((await token.balanceOf(merchant.address)).toString()).to.equal(ethers.utils.parseEther("9.9").toString());
    expect((await token.balanceOf(feeRecipient.address)).toString()).to.equal(ethers.utils.parseEther("0.1").toString());
  });

  it("refunds expired unfulfilled orders", async function () {
    const { buyer, merchant, token, escrow } = await deployFixture();
    const amount = ethers.utils.parseEther("5");

    const tx = await escrow
      .connect(buyer)
      .createOrder(merchant.address, token.address, amount, "ipfs://order-2", ethers.utils.id("order-2"), 1);
    const receipt = await tx.wait();
    const orderId = receipt.events.find((entry) => entry.event === "OrderCreated").args.orderId;

    await ethers.provider.send("evm_increaseTime", [2]);
    await ethers.provider.send("evm_mine");

    await escrow.connect(buyer).claimExpiredRefund(orderId);
    expect((await token.balanceOf(buyer.address)).toString()).to.equal(ethers.utils.parseEther("100").toString());
  });

  it("blocks unsupported tokens", async function () {
    const { buyer, merchant, escrow } = await deployFixture();
    const Other = await ethers.getContractFactory("MockERC20");
    const other = await Other.deploy("Other", "OTHER", 18);
    await other.deployed();
    await other.mint(buyer.address, ethers.utils.parseEther("1"));
    await other.connect(buyer).approve(escrow.address, ethers.utils.parseEther("1"));

    let revertedWithUnsupportedToken = false;
    try {
      await escrow
        .connect(buyer)
        .createOrder(merchant.address, other.address, ethers.utils.parseEther("1"), "ipfs://order-3", ethers.utils.id("order-3"), 0);
    } catch (error) {
      revertedWithUnsupportedToken = String(error.message).includes("UnsupportedPaymentToken");
    }

    expect(revertedWithUnsupportedToken).to.equal(true);
  });
});
