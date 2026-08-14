const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  const feeRecipient = process.env.FEE_RECIPIENT || deployer.address;
  const protocolFeeBps = Number(process.env.PROTOCOL_FEE_BPS || 75);
  const fulfillmentWindow = Number(process.env.FULFILLMENT_WINDOW || 14 * 24 * 60 * 60);

  console.log("Deploying bStonkShop contracts with:", deployer.address);

  const Registry = await ethers.getContractFactory("BStonkAssetRegistry");
  const registry = await Registry.deploy();
  await registry.deployed();

  const Escrow = await ethers.getContractFactory("BStonkShopEscrow");
  const escrow = await Escrow.deploy(registry.address, feeRecipient, protocolFeeBps, fulfillmentWindow);
  await escrow.deployed();

  console.log("BStonkAssetRegistry:", registry.address);
  console.log("BStonkShopEscrow:", escrow.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

