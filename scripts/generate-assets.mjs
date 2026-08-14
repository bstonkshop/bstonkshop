import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const materialDir = join(root, 'material');
const twitterDir = join(root, 'Twitter');
const twitterImageDir = join(root, 'Twitter', 'images');
const websiteAssetDir = join(root, 'website', 'public', 'assets');

for (const dir of [materialDir, twitterDir, twitterImageDir, websiteAssetDir]) {
  mkdirSync(dir, { recursive: true });
}

const colors = {
  bg: '#05070b',
  panel: '#0b1117',
  lime: '#d6ff7a',
  green: '#46f2a8',
  gold: '#f6b94d',
  cyan: '#72d8ff',
  text: '#f3f7eb',
  muted: '#9da99d'
};

function websiteLogo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="180" viewBox="0 0 760 180" role="img" aria-labelledby="title desc">
  <title id="title">bStonkShop logo</title>
  <desc id="desc">A market chart shopping bag mark beside the bStonkShop wordmark.</desc>
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${colors.lime}"/>
      <stop offset="0.55" stop-color="${colors.green}"/>
      <stop offset="1" stop-color="${colors.gold}"/>
    </linearGradient>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="760" height="180" fill="none"/>
  <g transform="translate(22 20)">
    <path d="M39 45c0-22 18-39 41-39s41 17 41 39" fill="none" stroke="url(#g)" stroke-width="12" stroke-linecap="round"/>
    <path d="M20 45h120l-11 94H31L20 45Z" fill="${colors.panel}" stroke="url(#g)" stroke-width="8" stroke-linejoin="round"/>
    <path d="M45 111l21-24 19 16 31-39" fill="none" stroke="${colors.lime}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>
    <circle cx="45" cy="111" r="5" fill="${colors.lime}"/>
    <circle cx="66" cy="87" r="5" fill="${colors.green}"/>
    <circle cx="85" cy="103" r="5" fill="${colors.gold}"/>
    <circle cx="116" cy="64" r="5" fill="${colors.lime}"/>
  </g>
  <text x="185" y="88" fill="${colors.text}" font-family="Inter, Arial, sans-serif" font-size="54" font-weight="900" letter-spacing="0">bStonkShop</text>
  <text x="190" y="126" fill="${colors.muted}" font-family="Inter, Arial, sans-serif" font-size="21" font-weight="700" letter-spacing="3">SHOP WITH MARKET-BACKED MOMENTUM</text>
</svg>`;
}

function navLogo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="430" height="78" viewBox="0 0 430 78" role="img" aria-labelledby="title desc">
  <title id="title">bStonkShop navigation logo</title>
  <desc id="desc">A compact shopping bag chart mark beside the bStonkShop wordmark.</desc>
  <defs>
    <linearGradient id="navMark" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${colors.lime}"/>
      <stop offset="0.58" stop-color="${colors.green}"/>
      <stop offset="1" stop-color="${colors.gold}"/>
    </linearGradient>
    <filter id="navGlow" x="-24%" y="-24%" width="148%" height="148%">
      <feGaussianBlur stdDeviation="2.2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="430" height="78" fill="none"/>
  <g transform="translate(6 8)">
    <path d="M14 22c0-11 9-19 21-19s21 8 21 19" fill="none" stroke="url(#navMark)" stroke-width="4.8" stroke-linecap="round"/>
    <path d="M6 22h58l-5.2 41H11.2L6 22Z" fill="${colors.panel}" stroke="url(#navMark)" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M17 49l10-12 9 7 15-20" fill="none" stroke="${colors.lime}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" filter="url(#navGlow)"/>
  </g>
  <text x="98" y="54" fill="${colors.text}" font-family="Inter, Arial, sans-serif" font-size="39" font-weight="900" letter-spacing="0">bStonkShop</text>
</svg>`;
}

function twitterLogo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" role="img" aria-labelledby="title desc">
  <title id="title">bStonkShop social logo</title>
  <desc id="desc">A glowing bStonkShop monogram built from a shopping bag and market candles.</desc>
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="70%">
      <stop offset="0" stop-color="#16351f"/>
      <stop offset="0.48" stop-color="#08140e"/>
      <stop offset="1" stop-color="#020406"/>
    </radialGradient>
    <linearGradient id="mark" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="${colors.lime}"/>
      <stop offset="0.55" stop-color="${colors.green}"/>
      <stop offset="1" stop-color="${colors.gold}"/>
    </linearGradient>
    <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="24" stdDeviation="24" flood-color="#46f2a8" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect width="1024" height="1024" rx="190" fill="url(#bg)"/>
  <g opacity="0.18" stroke="${colors.lime}" stroke-width="2">
    <path d="M90 235h844M90 365h844M90 495h844M90 625h844M90 755h844"/>
    <path d="M235 90v844M365 90v844M495 90v844M625 90v844M755 90v844"/>
  </g>
  <g transform="translate(212 165)" filter="url(#shadow)">
    <path d="M155 160c0-82 65-145 145-145s145 63 145 145" fill="none" stroke="url(#mark)" stroke-width="46" stroke-linecap="round"/>
    <path d="M70 168h460l-44 418H114L70 168Z" fill="#07100b" stroke="url(#mark)" stroke-width="36" stroke-linejoin="round"/>
    <path d="M167 490l84-106 75 62 120-170" fill="none" stroke="${colors.lime}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="300" y="610" text-anchor="middle" fill="${colors.text}" font-family="Inter, Arial, sans-serif" font-size="116" font-weight="1000">BSS</text>
  </g>
</svg>`;
}

function dynamicCard() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-labelledby="title desc">
  <title id="title">bStonkShop animated launch card</title>
  <desc id="desc">Animated market-backed shopping launch graphic for social posting.</desc>
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#04060a"/>
      <stop offset="0.55" stop-color="#0a1510"/>
      <stop offset="1" stop-color="#111006"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" x2="1">
      <stop offset="0" stop-color="${colors.lime}"/>
      <stop offset="0.5" stop-color="${colors.green}"/>
      <stop offset="1" stop-color="${colors.gold}"/>
    </linearGradient>
    <filter id="glow"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <style>
      @keyframes slide { from { transform: translateX(0); } to { transform: translateX(-420px); } }
      @keyframes pulse { 0%,100% { opacity: .55; transform: scale(1); } 50% { opacity: 1; transform: scale(1.02); } }
      @keyframes draw { from { stroke-dashoffset: 820; } to { stroke-dashoffset: 0; } }
      .ticker { animation: slide 9s linear infinite; }
      .pulse { transform-origin: 1140px 450px; animation: pulse 3s ease-in-out infinite; }
      .chart { stroke-dasharray: 820; animation: draw 4s ease-in-out infinite alternate; }
    </style>
  </defs>
  <rect width="1600" height="900" fill="url(#bg)"/>
  <g opacity="0.16" stroke="#d6ff7a" stroke-width="2">
    <path d="M0 170h1600M0 310h1600M0 450h1600M0 590h1600M0 730h1600"/>
    <path d="M170 0v900M360 0v900M550 0v900M740 0v900M930 0v900M1120 0v900M1310 0v900M1500 0v900"/>
  </g>
  <g class="ticker" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="900">
    <text x="80" y="82" fill="${colors.lime}">$AAPL +1.8%</text>
    <text x="370" y="82" fill="${colors.green}">$NVDA +2.1%</text>
    <text x="690" y="82" fill="${colors.gold}">$TSLA +3.4%</text>
    <text x="990" y="82" fill="${colors.cyan}">$MSFT +0.9%</text>
    <text x="1300" y="82" fill="${colors.lime}">BSC CHECKOUT LIVE</text>
    <text x="1720" y="82" fill="${colors.green}">$AAPL +1.8%</text>
  </g>
  <text x="100" y="285" fill="${colors.text}" font-family="Inter, Arial, sans-serif" font-size="96" font-weight="1000">bStonkShop</text>
  <text x="104" y="360" fill="${colors.lime}" font-family="Inter, Arial, sans-serif" font-size="42" font-weight="900">Shop with market-backed momentum.</text>
  <text x="106" y="426" fill="${colors.muted}" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="650">Stock-backed tokens. Real checkout utility. Built on BNB Smart Chain.</text>
  <path class="chart" d="M120 690C260 660 280 560 400 585S560 685 690 570S845 410 980 458s210 66 342-104" fill="none" stroke="url(#accent)" stroke-width="24" stroke-linecap="round" filter="url(#glow)"/>
  <g class="pulse">
    <rect x="1010" y="210" width="420" height="420" rx="42" fill="#07100b" stroke="url(#accent)" stroke-width="16"/>
    <path d="M1114 330c0-59 47-104 106-104s106 45 106 104" fill="none" stroke="url(#accent)" stroke-width="30" stroke-linecap="round"/>
    <path d="M1064 332h312l-30 238h-252l-30-238Z" fill="#0b1117" stroke="url(#accent)" stroke-width="24" stroke-linejoin="round"/>
    <path d="M1134 502l54-67 50 42 79-111" fill="none" stroke="${colors.lime}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="1220" y="720" text-anchor="middle" fill="${colors.text}" font-family="Inter, Arial, sans-serif" font-size="46" font-weight="950">@bStonkShop</text>
  </g>
</svg>`;
}

function postImage(index, title, subtitle, focus, accent = colors.lime) {
  const id = `p${index}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-labelledby="${id}title ${id}desc">
  <title id="${id}title">${title}</title>
  <desc id="${id}desc">${subtitle}</desc>
  <defs>
    <linearGradient id="${id}bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#05070b"/>
      <stop offset="0.58" stop-color="#0b1511"/>
      <stop offset="1" stop-color="#171205"/>
    </linearGradient>
    <linearGradient id="${id}line" x1="0" x2="1">
      <stop offset="0" stop-color="${accent}"/>
      <stop offset="1" stop-color="${colors.gold}"/>
    </linearGradient>
    <filter id="${id}glow"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <style>
      @keyframes ${id}float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-16px); } }
      @keyframes ${id}dash { from { stroke-dashoffset: 700; } to { stroke-dashoffset: 0; } }
      .${id}float { animation: ${id}float 4s ease-in-out infinite; }
      .${id}dash { stroke-dasharray: 700; animation: ${id}dash 4s ease-in-out infinite alternate; }
    </style>
  </defs>
  <rect width="1600" height="900" fill="url(#${id}bg)"/>
  <g opacity="0.14" stroke="#d6ff7a" stroke-width="2">
    <path d="M0 180h1600M0 330h1600M0 480h1600M0 630h1600M0 780h1600"/>
    <path d="M210 0v900M420 0v900M630 0v900M840 0v900M1050 0v900M1260 0v900M1470 0v900"/>
  </g>
  <text x="96" y="120" fill="${colors.lime}" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="950">bStonkShop Dispatch 0${index}</text>
  <text x="96" y="284" fill="${colors.text}" font-family="Inter, Arial, sans-serif" font-size="82" font-weight="1000">${title}</text>
  <text x="100" y="365" fill="${colors.muted}" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="700">${subtitle}</text>
  <path class="${id}dash" d="M104 690C270 650 334 528 492 565s230 142 372-3 235-182 394-102 180 82 260 28" fill="none" stroke="url(#${id}line)" stroke-width="22" stroke-linecap="round" filter="url(#${id}glow)"/>
  <g class="${id}float" transform="translate(1020 190)">
    <rect width="420" height="490" rx="40" fill="#07100b" stroke="url(#${id}line)" stroke-width="12"/>
    <text x="42" y="78" fill="${colors.muted}" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="800">CHECKOUT ASSET</text>
    <text x="42" y="148" fill="${colors.text}" font-family="Inter, Arial, sans-serif" font-size="70" font-weight="1000">${focus}</text>
    <rect x="42" y="205" width="336" height="62" rx="31" fill="${accent}" opacity="0.95"/>
    <text x="210" y="247" text-anchor="middle" fill="#06100a" font-family="Inter, Arial, sans-serif" font-size="25" font-weight="1000">ESCROW FUNDED</text>
    <path d="M74 394l64-76 55 45 92-126" fill="none" stroke="${colors.lime}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="210" y="438" text-anchor="middle" fill="${colors.text}" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="900">@bStonkShop</text>
  </g>
</svg>`;
}

const posts = [
  {
    file: 'post-01.md',
    image: 'post-01.svg',
    title: 'Stocks meet checkout',
    subtitle: 'The next shopping rail on BNB Smart Chain.',
    focus: 'bNVDA',
    body: `bStonkShop is building the shopping layer for stock-backed tokens on BNB Smart Chain.\n\nThe idea is simple: approved market-backed assets should do more than sit in a wallet. They should move through real checkout flows, merchant escrow, refunds, and on-chain order receipts.\n\nFollow @bStonkShop for the build.`
  },
  {
    file: 'post-02.md',
    image: 'post-02.svg',
    title: 'Escrow before hype',
    subtitle: 'Buyer protection and merchant settlement by contract.',
    focus: 'ESCROW',
    body: `Checkout needs trust.\n\nbStonkShop starts with a smart contract escrow model: the buyer funds the order, the merchant fulfills it, and settlement follows confirmation, refund rules, or resolver action.\n\nStock-backed payments deserve serious commerce rails.`
  },
  {
    file: 'post-03.md',
    image: 'post-03.svg',
    title: 'Whitelist the assets',
    subtitle: 'Partner-backed tokens first, open chaos never.',
    focus: 'REGISTRY',
    body: `bStonkShop is designed around whitelisted stock-backed payment assets.\n\nThat means registry approval, clear metadata, active status controls, and a path for compliant partners before mainnet scale.\n\nReal-world exposure needs real operational discipline.`
  },
  {
    file: 'post-04.md',
    image: 'post-04.svg',
    title: 'For merchants',
    subtitle: 'New demand, crypto-native orders, cleaner settlement.',
    focus: 'GMV',
    body: `Merchants should be able to accept stock-backed tokens without becoming a trading desk.\n\nbStonkShop gives sellers a checkout surface, escrow status, protocol fee routing, and a path toward hosted checkout integrations.\n\nThe market can shop.`
  },
  {
    file: 'post-05.md',
    image: 'post-05.svg',
    title: 'Built on BSC',
    subtitle: 'Low-fee commerce for market-backed wallets.',
    focus: 'BSC',
    body: `bStonkShop is targeting BNB Smart Chain because checkout should be fast, affordable, and familiar to retail crypto users.\n\nThe mission: make stock-backed tokens useful in real commerce, one verified merchant flow at a time.\n\nFollow @bStonkShop.`
  }
];

writeFileSync(join(materialDir, 'website-logo.svg'), websiteLogo());
writeFileSync(join(materialDir, 'nav-logo.svg'), navLogo());
writeFileSync(join(materialDir, 'twitter-logo.svg'), twitterLogo());
writeFileSync(join(materialDir, 'twitter-launch-animated.svg'), dynamicCard());
copyFileSync(join(materialDir, 'website-logo.svg'), join(websiteAssetDir, 'website-logo.svg'));
copyFileSync(join(materialDir, 'nav-logo.svg'), join(websiteAssetDir, 'nav-logo.svg'));

writeFileSync(
  join(materialDir, 'brand-notes.md'),
  `# bStonkShop Brand Notes\n\n- Website logo: material/website-logo.svg\n- Navigation logo: material/nav-logo.svg\n- X/Twitter logo: material/twitter-logo.svg\n- Animated launch card: material/twitter-launch-animated.svg\n- Primary palette: deep ink, electric lime, market green, and commerce gold.\n- Recommended account handle: @bStonkShop\n- Recommended bio: Stock-backed tokens, real checkout utility. Building the shopping layer for market-backed assets on BNB Smart Chain.\n`
);

writeFileSync(
  join(twitterDir, 'twitter-bio.txt'),
  `Stock-backed tokens, real checkout utility. Building the shopping layer for market-backed assets on BNB Smart Chain.`
);

writeFileSync(
  join(twitterDir, 'README.md'),
  `# bStonkShop X/Twitter Launch Kit\n\nUse the bio in \`twitter-bio.txt\` and publish the five post drafts in sequence. Each post has a matching animated SVG in \`Twitter/images/\`.\n\nRecommended cadence:\n\n1. Project introduction.\n2. Escrow and buyer protection.\n3. Asset whitelist and partner discipline.\n4. Merchant value proposition.\n5. BNB Smart Chain launch direction.\n`
);

for (const [i, post] of posts.entries()) {
  writeFileSync(join(twitterImageDir, post.image), postImage(i + 1, post.title, post.subtitle, post.focus, i % 2 === 0 ? colors.lime : colors.green));
  writeFileSync(
    join(twitterDir, post.file),
    `# ${post.title}\n\nImage: \`images/${post.image}\`\n\n${post.body}\n`
  );
}

writeFileSync(
  join(twitterDir, 'all-posts.md'),
  posts
    .map((post, index) => `## Post ${index + 1}: ${post.title}\n\nImage: \`images/${post.image}\`\n\n${post.body}`)
    .join('\n\n')
);

console.log('Generated bStonkShop brand and Twitter assets.');
