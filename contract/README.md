# bStonkShop Contracts

The contract package contains the first bStonkShop protocol layer for BNB Smart Chain.

## Contracts

- `BStonkAssetRegistry.sol` - owner-managed registry for approved stock-backed payment tokens.
- `BStonkShopEscrow.sol` - order escrow for buyer payments, merchant fulfillment, refunds, releases, and dispute resolution.
- `MockERC20.sol` - local test token for development only.

## Install

```bash
npm install
```

## Compile

```bash
npm run compile
```

## Test

```bash
npm test
```

## Deploy to BSC Testnet

```bash
cp .env.example .env
npm run deploy:testnet
```

Required environment variables:

- `PRIVATE_KEY`
- `BSC_TESTNET_RPC_URL`
- `FEE_RECIPIENT`
- `PROTOCOL_FEE_BPS`
- `FULFILLMENT_WINDOW`

## Mainnet Readiness Checklist

- Independent audit complete.
- Legal review complete for all stock-backed payment assets.
- Registry ownership moved to multisig.
- Resolver role moved to multisig or policy-controlled operations wallet.
- Emergency pause runbook tested.
- Contract addresses published in GitHub and documentation.
- BscScan verification completed.

