// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable2Step.sol";

contract BStonkAssetRegistry is Ownable2Step {
    struct Asset {
        string symbol;
        address token;
        address oracle;
        uint8 decimals;
        uint16 collateralRatioBps;
        bool active;
        uint64 updatedAt;
    }

    mapping(bytes32 => Asset) private assets;
    mapping(address => bytes32) private assetIdByToken;
    bytes32[] private assetIds;

    event AssetRegistered(
        bytes32 indexed assetId,
        string symbol,
        address indexed token,
        address indexed oracle,
        uint16 collateralRatioBps
    );
    event AssetStatusChanged(bytes32 indexed assetId, bool active);
    event AssetOracleChanged(bytes32 indexed assetId, address indexed oracle);
    event AssetCollateralChanged(bytes32 indexed assetId, uint16 collateralRatioBps);

    error InvalidAsset();
    error InvalidToken();
    error AssetExists();
    error AssetNotFound();
    error InvalidCollateralRatio();

    function registerAsset(
        bytes32 assetId,
        string calldata symbol,
        address token,
        address oracle,
        uint8 decimals,
        uint16 collateralRatioBps
    ) external onlyOwner {
        if (assetId == bytes32(0) || bytes(symbol).length == 0) revert InvalidAsset();
        if (token == address(0)) revert InvalidToken();
        if (assets[assetId].token != address(0) || assetIdByToken[token] != bytes32(0)) revert AssetExists();
        if (collateralRatioBps < 10_000) revert InvalidCollateralRatio();

        assets[assetId] = Asset({
            symbol: symbol,
            token: token,
            oracle: oracle,
            decimals: decimals,
            collateralRatioBps: collateralRatioBps,
            active: true,
            updatedAt: uint64(block.timestamp)
        });

        assetIdByToken[token] = assetId;
        assetIds.push(assetId);

        emit AssetRegistered(assetId, symbol, token, oracle, collateralRatioBps);
    }

    function setAssetStatus(bytes32 assetId, bool active) external onlyOwner {
        Asset storage asset = _asset(assetId);
        asset.active = active;
        asset.updatedAt = uint64(block.timestamp);
        emit AssetStatusChanged(assetId, active);
    }

    function setAssetOracle(bytes32 assetId, address oracle) external onlyOwner {
        Asset storage asset = _asset(assetId);
        asset.oracle = oracle;
        asset.updatedAt = uint64(block.timestamp);
        emit AssetOracleChanged(assetId, oracle);
    }

    function setCollateralRatio(bytes32 assetId, uint16 collateralRatioBps) external onlyOwner {
        if (collateralRatioBps < 10_000) revert InvalidCollateralRatio();
        Asset storage asset = _asset(assetId);
        asset.collateralRatioBps = collateralRatioBps;
        asset.updatedAt = uint64(block.timestamp);
        emit AssetCollateralChanged(assetId, collateralRatioBps);
    }

    function getAsset(bytes32 assetId) external view returns (Asset memory) {
        return _assetView(assetId);
    }

    function getAssetByToken(address token) external view returns (Asset memory) {
        bytes32 assetId = assetIdByToken[token];
        if (assetId == bytes32(0)) revert AssetNotFound();
        return _assetView(assetId);
    }

    function isActivePaymentToken(address token) external view returns (bool) {
        bytes32 assetId = assetIdByToken[token];
        return assetId != bytes32(0) && assets[assetId].active;
    }

    function assetCount() external view returns (uint256) {
        return assetIds.length;
    }

    function assetIdAt(uint256 index) external view returns (bytes32) {
        return assetIds[index];
    }

    function _asset(bytes32 assetId) private view returns (Asset storage asset) {
        asset = assets[assetId];
        if (asset.token == address(0)) revert AssetNotFound();
    }

    function _assetView(bytes32 assetId) private view returns (Asset memory asset) {
        asset = assets[assetId];
        if (asset.token == address(0)) revert AssetNotFound();
    }
}

