<script setup>
import { computed, ref } from 'vue';

const waitlistEmail = ref('');
const waitlistStatus = ref('idle');
const waitlistMessage = ref('');

const isEmailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(waitlistEmail.value.trim()));

function submitWaitlist() {
  const email = waitlistEmail.value.trim();

  if (!email) {
    waitlistStatus.value = 'error';
    waitlistMessage.value = 'Enter your email to request early access.';
    return;
  }

  if (!isEmailValid.value) {
    waitlistStatus.value = 'error';
    waitlistMessage.value = 'Use a valid email address to join the waitlist.';
    return;
  }

  waitlistEmail.value = '';
  waitlistStatus.value = 'success';
  waitlistMessage.value = 'Success. You are on the bStonkShop early access list.';
}
</script>

<template>
  <main class="site-shell">
    <nav class="nav">
      <a class="brand" href="#top" aria-label="bStonkShop home">
        <img class="brand-mark" src="/assets/bstonkshop-logo.png" alt="" />
        <span class="brand-word">bStonkShop</span>
      </a>
      <div class="nav-links" aria-label="Primary navigation">
        <a href="#shop">Shop</a>
        <a href="#protocol">Protocol</a>
        <a href="#merchants">Merchants</a>
        <a href="#faq">FAQ</a>
      </div>
      <div class="nav-actions">
        <a class="nav-social" href="https://x.com/bStonkShop" target="_blank" rel="noreferrer" aria-label="Follow bStonkShop on X">
          <span class="nav-social-icon">X</span>
          <span class="nav-social-name">BstonkShop</span>
        </a>
        <a class="nav-social" href="https://github.com/bstonkshop" target="_blank" rel="noreferrer" aria-label="View bStonkShop on GitHub">
          <span class="nav-social-icon">GH</span>
          <span class="nav-social-name">GitHub</span>
        </a>
        <a class="nav-cta" href="#launch">Join waitlist</a>
      </div>
    </nav>

    <section id="top" class="hero section-grid">
      <div class="hero-copy">
        <p class="eyebrow">BNB Smart Chain commerce</p>
        <h1>
          <span>Stock-backed tokens.</span>
          <span class="headline-accent">Useful at checkout.</span>
        </h1>
        <p class="lead">
          bStonkShop turns whitelisted market-backed assets into spendable shopping power,
          with escrowed settlement for merchants and buyers.
        </p>
        <div class="hero-actions">
          <a class="primary-action" href="#launch">Open early access</a>
          <a class="secondary-action" href="#protocol">View protocol</a>
        </div>
        <div class="metrics">
          <div>
            <strong>3</strong>
            <span>launch rails</span>
          </div>
          <div>
            <strong>BSC</strong>
            <span>settlement layer</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>crypto checkout</span>
          </div>
        </div>
      </div>

      <div class="checkout-card" aria-label="bStonkShop checkout preview">
        <div class="ticker-strip">
          <span>$AAPL +1.8%</span>
          <span>$TSLA +3.4%</span>
          <span>$NVDA +2.1%</span>
        </div>
        <div class="terminal-head">
          <span>bstonkshop.com</span>
          <strong>BNB Smart Chain</strong>
        </div>
        <div class="product-row">
          <div class="product-art">BSS</div>
          <div>
            <p>Creator Hardware Kit</p>
            <span>Ships with on-chain receipt</span>
          </div>
          <strong>$249</strong>
        </div>
        <div class="payment-panel">
          <div class="panel-label">
            <span>Pay with</span>
            <strong>Stock-backed token</strong>
          </div>
          <div class="asset-choice active">
            <span class="asset-dot"></span>
            <div>
              <strong>bNVDA</strong>
              <span>Tokenized NVIDIA exposure</span>
            </div>
            <em>0.7132</em>
          </div>
          <div class="asset-choice">
            <span class="asset-dot gold"></span>
            <div>
              <strong>bAAPL</strong>
              <span>Tokenized Apple exposure</span>
            </div>
            <em>1.0948</em>
          </div>
        </div>
        <div class="settlement-flow">
          <span>Wallet</span>
          <i></i>
          <span>Escrow</span>
          <i></i>
          <span>Merchant</span>
        </div>
        <button class="checkout-button" type="button">Escrow order</button>
      </div>
    </section>

    <section id="shop" class="section-grid story-block">
      <div>
        <p class="section-number">01 Shopping</p>
        <h2>Turn market culture into real buying power.</h2>
        <p>
          Users can spend approved stock-backed BEP-20 tokens while merchants receive
          predictable escrowed settlement. The experience feels like modern ecommerce, not
          a trading terminal.
        </p>
      </div>
      <div class="feature-stack">
        <article>
          <span>Browse</span>
          <strong>Curated merchants</strong>
          <p>Start with digital goods, hardware, creator merch, and memberships.</p>
        </article>
        <article>
          <span>Select</span>
          <strong>Whitelisted assets</strong>
          <p>Support partner-issued tokens only after review and registry approval.</p>
        </article>
        <article>
          <span>Settle</span>
          <strong>On-chain escrow</strong>
          <p>Funds release after fulfillment, receipt confirmation, or resolver action.</p>
        </article>
      </div>
    </section>

    <section id="protocol" class="protocol">
      <div class="section-heading">
        <p class="section-number">02 Protocol</p>
        <h2>A checkout layer for compliant stock-backed assets.</h2>
      </div>
      <div class="protocol-grid">
        <article>
          <h3>Asset Registry</h3>
          <p>Stores approved token addresses, symbols, metadata, and active status.</p>
          <span>Whitelist first</span>
        </article>
        <article>
          <h3>Order Escrow</h3>
          <p>Holds buyer funds until delivery is confirmed, refunded, or resolved.</p>
          <span>Buyer protection</span>
        </article>
        <article>
          <h3>Merchant Rails</h3>
          <p>Gives sellers a crypto-native payment option without handling raw order risk.</p>
          <span>Composable checkout</span>
        </article>
      </div>
    </section>

    <section id="merchants" class="section-grid merchant-section">
      <div class="merchant-panel">
        <div class="receipt">
          <span>Order #BSS-0007</span>
          <strong>Paid in bTSLA</strong>
          <p>Escrow funded</p>
          <p>Fulfillment window: 14 days</p>
          <p>Resolver: multisig</p>
        </div>
      </div>
      <div>
        <p class="section-number">03 Merchants</p>
        <h2>Capture crypto demand without becoming a market desk.</h2>
        <p>
          bStonkShop is designed for merchants who want new customers, on-chain receipts,
          and settlement controls. The protocol handles escrow state; the storefront keeps
          checkout simple.
        </p>
        <div class="merchant-points">
          <span>Hosted checkout</span>
          <span>Order metadata</span>
          <span>Protocol fee routing</span>
          <span>Dispute controls</span>
        </div>
      </div>
    </section>

    <section class="compare">
      <div class="section-heading">
        <p class="section-number">04 Compare</p>
        <h2>Built for spending, not just speculation.</h2>
      </div>
      <div class="compare-table" role="table" aria-label="Checkout comparison">
        <div role="row" class="table-head">
          <span role="columnheader">Feature</span>
          <span role="columnheader">bStonkShop</span>
          <span role="columnheader">Typical token pay</span>
          <span role="columnheader">Card checkout</span>
        </div>
        <div role="row">
          <span>Payment asset</span>
          <strong>Whitelisted stock-backed token</strong>
          <span>Any listed crypto</span>
          <span>Fiat</span>
        </div>
        <div role="row">
          <span>Settlement logic</span>
          <strong>Escrow contract</strong>
          <span>Direct transfer</span>
          <span>Processor ledger</span>
        </div>
        <div role="row">
          <span>Buyer protection</span>
          <strong>Refund and dispute paths</strong>
          <span>Limited</span>
          <span>Chargebacks</span>
        </div>
        <div role="row">
          <span>Merchant control</span>
          <strong>On-chain status</strong>
          <span>Manual tracking</span>
          <span>Processor dashboard</span>
        </div>
      </div>
    </section>

    <section id="faq" class="faq">
      <div>
        <p class="section-number">05 FAQ</p>
        <h2>Questions, answered straight.</h2>
      </div>
      <div class="faq-list">
        <details open>
          <summary>Does bStonkShop issue stocks?</summary>
          <p>No. The first protocol version is designed around whitelisted partner assets and checkout escrow.</p>
        </details>
        <details>
          <summary>Why BNB Smart Chain?</summary>
          <p>BSC gives the project low fees, broad wallet support, and a large retail crypto audience.</p>
        </details>
        <details>
          <summary>Can merchants receive stablecoins?</summary>
          <p>V2 can add routing partners so merchants choose settlement preferences while users still pay with approved assets.</p>
        </details>
        <details>
          <summary>Is this ready for mainnet funds?</summary>
          <p>No. Mainnet launch should follow legal review, partner diligence, audits, and public testnet validation.</p>
        </details>
      </div>
    </section>

    <section id="launch" class="launch">
      <p class="eyebrow">Names are open</p>
      <h2>Reserve the shopping layer for stock-backed tokens.</h2>
      <p>Follow @bStonkShop and join the first merchant cohort on BNB Smart Chain.</p>
      <form class="waitlist-form" @submit.prevent="submitWaitlist">
        <input
          v-model="waitlistEmail"
          type="email"
          placeholder="founder@merchant.com"
          aria-label="Email address"
          autocomplete="email"
        />
        <button type="submit">{{ waitlistStatus === 'success' ? 'Submitted' : 'Request access' }}</button>
      </form>
      <p
        v-if="waitlistMessage"
        class="waitlist-feedback"
        :class="waitlistStatus"
        role="status"
        aria-live="polite"
      >
        {{ waitlistMessage }}
      </p>
    </section>
  </main>
</template>
