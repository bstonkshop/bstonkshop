# bStonkShop Project Plan

## 1. Executive Summary

bStonkShop is a BNB Smart Chain shopping protocol and storefront concept that lets users spend whitelisted stock-backed tokens in ecommerce checkout flows. The product turns stock-referenced assets into practical purchasing power while giving merchants crypto-native settlement rails.

The project should launch as a curated marketplace and protocol layer rather than an unrestricted token issuer. The safest first version is merchant escrow plus whitelisted payment assets from compliant partners.

## 2. Brand Foundation

- Name: bStonkShop
- Domain: bstonkshop.com as the primary domain, with bstonk.shop reserved for campaigns.
- X/Twitter: @bStonkShop
- Tagline: Shop with market-backed momentum.
- One-liner: Stock-backed tokens, real checkout utility, built on BNB Smart Chain.
- Voice: sharp, confident, practical, and user-owned.

## 3. Product Thesis

Crypto users hold volatile assets but still need everyday utility. Traditional stock exposure has brand recognition and cultural gravity, yet it rarely becomes spendable in web3 commerce. bStonkShop connects those worlds by making approved stock-backed tokens usable at checkout.

The user experience should feel simple:

- Connect a wallet.
- Choose a product.
- Pay with a whitelisted stock-backed token.
- Funds are escrowed by smart contract.
- Merchant fulfills the order.
- Buyer confirms delivery or disputes within the settlement window.

## 4. Target Users

- Web3 shoppers holding tokenized stock exposure.
- BSC ecosystem users looking for practical token utility.
- Merchants selling digital goods, hardware, merch, subscriptions, or creator products.
- Asset issuers seeking real usage for compliant stock-backed tokens.
- Communities around public-market culture and on-chain commerce.

## 5. Core Features

### V1 Marketplace

- Landing site with wallet-first positioning.
- Product listing pages for curated launch merchants.
- Checkout with whitelisted stock-backed BEP-20 tokens.
- Escrowed order settlement.
- Refund and dispute flows.
- Merchant dashboard for order status and settlement.
- Basic analytics for GMV, token mix, and conversion.

### V1 Protocol

- Asset registry for whitelisted stock-backed tokens.
- Merchant escrow contract.
- Fee recipient and configurable protocol fee.
- Pausable controls for emergency response.
- Role-based dispute resolver.
- Deployment scripts for BNB Smart Chain testnet and mainnet.

### V2 Expansion

- Merchant SDK and hosted checkout.
- Dynamic token routing through liquidity partners.
- Oracle-backed pricing panels.
- Gift cards and subscription billing.
- Loyalty rewards funded by merchant campaigns.
- Index-style stock baskets for basket checkout.

## 6. Smart Contract Scope

The initial contract set should avoid issuing synthetic stocks directly. Instead, it should manage approved payment assets and order escrow.

- `BStonkAssetRegistry`: whitelists stock-backed payment tokens and stores metadata.
- `BStonkShopEscrow`: escrows buyer payments, tracks merchant orders, releases funds, refunds expired orders, and supports dispute resolution.
- `MockERC20`: local test token only.

Mainnet launch should happen only after audit, legal review, and partner selection for compliant token issuance or custody.

## 7. Website Scope

The website should explain the product in a premium, chain-native style:

- Hero section with a simulated checkout interface.
- Clear BNB Smart Chain positioning.
- Numbered product sections.
- Merchant and shopper value propositions.
- Protocol flow diagram.
- Comparison table against ordinary crypto checkout and traditional cards.
- FAQ and launch CTA.

The website is built in Vue.js and is intentionally static for the first milestone.

## 8. Brand Materials

Required launch materials:

- Website logo.
- X/Twitter logo.
- Animated social launch card.
- Five post graphics.
- Five launch post drafts.
- Bio for the X/Twitter account.

Design direction:

- Deep ink background.
- Electric lime and market green highlights.
- Warm gold accents for commerce.
- Ticker tape, candlestick, receipt, and vault motifs.
- Dense but polished product UI, similar to high-end web3 infrastructure sites.

## 9. Roadmap

### Phase 0: Foundation

- Finalize brand, domain, handle, and launch narrative.
- Publish the repository on GitHub.
- Create landing site and initial smart contracts.
- Prepare X/Twitter bio and launch posts.

### Phase 1: Prototype

- Deploy contracts to BNB Smart Chain testnet.
- Build a test storefront with mock stock-backed tokens.
- Add wallet connection, checkout, and escrow status views.
- Run internal test orders from purchase to release and refund.

### Phase 2: Partner Readiness

- Identify compliant stock-token or RWA partners.
- Complete legal and market data review.
- Define merchant onboarding requirements.
- Add sanctions and jurisdiction controls where required.
- Prepare audit scope.

### Phase 3: Public Testnet

- Launch public testnet checkout.
- Onboard 3 to 5 pilot merchants.
- Publish contract addresses, docs, and known limitations.
- Collect bug reports and checkout UX feedback.

### Phase 4: Mainnet Candidate

- Complete security audit and remediations.
- Add monitoring, emergency runbooks, and multisig ownership.
- Deploy registry and escrow contracts.
- Open curated merchant access.
- Start community campaigns and launch posts.

## 10. Metrics

- Wallet connections.
- Checkout starts.
- Checkout completion rate.
- Total escrow volume.
- Merchant count.
- Refund and dispute rate.
- Repeat shopper rate.
- Token mix by symbol.
- Average order value.

## 11. Risk Register

- Regulatory risk: stock-backed assets require careful issuer and jurisdiction strategy.
- Market data licensing risk: equity symbols and price data may require licensed feeds.
- Custody risk: collateral backing must be transparent and independently verified.
- Liquidity risk: users need an easy path to acquire and exit supported assets.
- Merchant risk: order disputes require clear policies and reliable fulfillment data.
- Smart contract risk: escrow logic needs audit before mainnet funds.

## 12. Immediate Next Steps

- Reserve domain and X/Twitter handle.
- Create GitHub organization and publish repository.
- Run contract tests and deploy to BSC testnet.
- Convert launch SVG assets into platform-ready PNG or MP4 exports if required.
- Recruit pilot merchants and compliant asset partners.

