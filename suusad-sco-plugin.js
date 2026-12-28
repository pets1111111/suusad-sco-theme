// SUUSAD.EE v6 vertical single-column light theme plugin for Erply Self-Checkout (sco.erply.com)
// Matches the approved vertical 9:16 mockup (suusad_sco_kassavaade.html) while keeping all native Erply logic intact.

const WELCOME_IMG_URL = 'https://suusad.ee/wp-content/uploads/2026/12/suusad-sco-avakuva.png';
const LOGO_URL = 'https://suusad.ee/suusad-logo.png';
const STYLE_ID = 'suusad-sco-custom-theme';
const FONT_ID = 'suusad-sco-montserrat-font';

function injectAssets() {
  if (!document.getElementById(FONT_ID)) {
    const link = document.createElement('link');
    link.id = FONT_ID;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&display=swap';
    document.head.appendChild(link);
  }

  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }

  style.textContent = `
    :root {
      --suusad-red: #e4151d;
      --suusad-red-soft: #fdecef;
      --suusad-green: #16a34a;
      --suusad-black: #181a1e;
      --suusad-dark: #222222;
      --suusad-muted: #6f7682;
      --suusad-bg: #f4f6f8;
      --suusad-white: #ffffff;
      --suusad-line: #e5e8ed;
    }

    html, body, #root, .AppErply {
      font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
      background-color: var(--suusad-bg) !important;
      color: var(--suusad-dark) !important;
    }

    /* ===== 1. WELCOME SCREEN ===== */
    .touchToStartWrapper {
      background-color: #ffffff !important;
      background-image: url('${WELCOME_IMG_URL}') !important;
      background-repeat: no-repeat !important;
      background-position: center center !important;
      background-size: contain !important;
      cursor: pointer !important;
    }
    .touchToStartWrapper > * {
      opacity: 0 !important;
      pointer-events: none !important;
    }

    /* ===== 2. TOP BAR: WHITE + RED STRIPE + SUUSAD.EE LOGO, ZERO OVERLAP ===== */
    .statusBar {
      background-color: var(--suusad-white) !important;
      color: var(--suusad-dark) !important;
      border-top: 5px solid var(--suusad-red) !important;
      border-bottom: 1px solid var(--suusad-line) !important;
      box-shadow: 0 2px 10px rgba(17, 24, 39, 0.05) !important;
      height: 68px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      padding: 0 12px !important;
    }
    .statusBar span, .statusBar div, .statusBar button {
      color: var(--suusad-dark) !important;
    }
    /* Keep HELP icon + label on one clean line & ensure right icons have breathing room */
    .statusBarItemLeft, .statusBarItemRight {
      border: 0 !important;
      position: relative !important;
      z-index: 4 !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 6px !important;
      padding: 0 8px !important;
      white-space: nowrap !important;
      flex-shrink: 0 !important;
    }
    .statusBarItemLeft > span, .statusBarItemRight > span {
      display: inline-block !important;
      font-size: 13px !important;
      font-weight: 700 !important;
      line-height: 1 !important;
    }
    .statusBar img {
      filter: brightness(0) saturate(100%) opacity(0.72) !important;
    }
    .statusBar img.suusad-header-logo {
      filter: none !important;
      height: 26px !important;
      width: auto !important;
      margin: 0 10px 0 4px !important;
      display: block !important;
    }

    /* Steps wrapper: flow cleanly without overlapping HELP */
    .statusBar > div[style*="position: absolute"] {
      position: static !important;
      transform: none !important;
      left: auto !important;
      margin: 0 auto !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 6px !important;
      height: auto !important;
    }
    .statusBar > div[style*="position: absolute"] > div {
      float: none !important;
      height: auto !important;
      padding: 6px 12px !important;
      border-radius: 999px !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 4px !important;
      font-size: 12px !important;
      font-weight: 700 !important;
      text-transform: uppercase !important;
      letter-spacing: 0.03em !important;
      white-space: nowrap !important;
    }
    .statusBar > div[style*="position: absolute"] > div > div:first-child,
    .statusBar > div[style*="position: absolute"] > div > div:last-child {
      display: none !important;
    }
    .statusBar > div[style*="position: absolute"] > div[style*="0.2"] {
      background-color: var(--suusad-red-soft) !important;
      color: var(--suusad-red) !important;
    }
    .statusBar > div[style*="position: absolute"] > div[style*="0.2"] span {
      color: var(--suusad-red) !important;
      font-weight: 800 !important;
    }

    /* ===== 3. VERTICAL PORTRAIT LAYOUT: FULL-WIDTH CART CARD ON TOP ===== */
    @media (orientation: portrait), (max-width: 1100px) {
      #leftPanel {
        position: fixed !important;
        left: 16px !important;
        right: 16px !important;
        top: 84px !important;
        bottom: 240px !important;
        width: auto !important;
        height: auto !important;
        background-color: var(--suusad-white) !important;
        border: 1px solid var(--suusad-line) !important;
        border-radius: 22px !important;
        box-shadow: 0 10px 28px rgba(17, 24, 39, 0.06) !important;
        overflow: hidden !important;
        z-index: 2 !important;
      }

      #rightPanel {
        position: fixed !important;
        left: 16px !important;
        right: 16px !important;
        top: auto !important;
        bottom: 16px !important;
        width: auto !important;
        height: 208px !important;
        background-color: var(--suusad-white) !important;
        border: 1px solid var(--suusad-line) !important;
        border-left: 6px solid var(--suusad-red) !important;
        border-radius: 22px !important;
        box-shadow: 0 10px 28px rgba(17, 24, 39, 0.07) !important;
        padding: 12px 16px !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: space-between !important;
        overflow: hidden !important;
        z-index: 3 !important;
      }

      /* Hide the giant grey t-shirt illustration on portrait */
      #rightPanel img[alt="Scan product"] {
        display: none !important;
      }

      #rightPanel > div > div.boldText {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 12px !important;
        margin: 0 !important;
        padding: 4px 0 !important;
      }

      #rightPanel .boldText img[alt="Scan"] {
        width: 34px !important;
        height: 34px !important;
      }

      #rightPanel .basketHeader {
        border-bottom: 0 !important;
        box-shadow: none !important;
        min-height: 0 !important;
        padding: 0 !important;
        display: flex !important;
        justify-content: flex-end !important;
      }

      /* ===== PAYMENT SCREEN (#paymentOptions): EXPAND SO KAART & KINKEKAART FIT CLEANLY ===== */
      div:has(#paymentOptions) #leftPanel,
      .AppErply:has(#paymentOptions) #leftPanel {
        bottom: 188px !important;
      }

      #rightPanel:has(#paymentOptions) {
        box-sizing: border-box !important;
        height: 148px !important;
        overflow: hidden !important;
        justify-content: center !important;
        gap: 0 !important;
        padding: 16px 20px !important;
      }

      div:has(#paymentOptions) #leftPanel,
      .AppErply:has(#paymentOptions) #leftPanel {
        bottom: 182px !important;
      }

      #rightPanel:has(#paymentOptions) > div[style*="margin-top"] {
        margin-top: 0 !important;
        display: block !important;
        width: 100% !important;
      }

      #rightPanel:has(#paymentOptions) div[style*="display: inline-grid"] {
        display: none !important;
      }

      #rightPanel:has(#paymentOptions) img[alt="MOP"] {
        max-height: 36px !important;
        width: auto !important;
      }

      #rightPanel:has(#paymentOptions) .scrollbar-container.ps {
        position: static !important;
        top: auto !important;
        left: auto !important;
        right: auto !important;
        height: auto !important;
        overflow: visible !important;
      }

      #paymentOptions {
        display: flex !important;
        flex-direction: column !important;
        gap: 12px !important;
        width: 100% !important;
      }

      #paymentOptions .buttonContainer {
        width: 100% !important;
        margin: 0 !important;
        display: flex !important;
        justify-content: center !important;
      }

      #paymentOptions .buttonContainer > div,
      #paymentOptions .buttonContainer button {
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
        height: 88px !important;
        border-radius: 16px !important;
        font-size: 20px !important;
        font-weight: 800 !important;
      }

      /* Prevent top bar "Valmis" clipping on 720px portrait screens */
      .statusBar {
        padding: 0 6px !important;
      }
      .statusBar img.suusad-header-logo {
        height: 22px !important;
        margin: 0 4px 0 2px !important;
      }
      .statusBarItemLeft, .statusBarItemRight {
        padding: 0 4px !important;
        gap: 3px !important;
      }
      .statusBarItemLeft > span, .statusBarItemRight > span {
        font-size: 11px !important;
      }
      .statusBar > div[style*="position: absolute"] {
        gap: 2px !important;
      }
      .statusBar > div[style*="position: absolute"] > div {
        padding: 5px 8px !important;
        font-size: 11px !important;
        gap: 3px !important;
      }
    }

    /* ===== GLOBAL PAYMENT OPTIONS (both portrait & desktop) ===== */
    #paymentOptions .giftCardPaymentButton,
    #paymentOptions .cashPaymentButton {
      display: none !important;
    }

    #paymentOptions .cardPaymentButton,
    #paymentOptions .cardPaymentButton > div,
    #paymentOptions .cardPaymentButton button {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      background-color: var(--suusad-green) !important;
      background-image: none !important;
      border-color: var(--suusad-green) !important;
      color: #ffffff !important;
      box-shadow: 0 10px 22px rgba(22, 163, 74, 0.28) !important;
      border-radius: 16px !important;
    }

    #paymentOptions .cardPaymentButton span,
    #paymentOptions .cardPaymentButton i,
    #paymentOptions .cardPaymentButton svg {
      color: #ffffff !important;
    }

    #paymentOptions .cardPaymentButton img {
      filter: brightness(0) invert(1) !important;
    }

    /* Hide tiny ERPLY logo watermark on card-terminal prompt */
    #rightPanel img[alt*="erply" i],
    #rightPanel img[src*="erply" i] {
      display: none !important;
    }

    /* ===== 4. SUBBAR (Ostukorv, KLIENT, TÜHISTA TEHING, LISA TOODE) ===== */
    .basketHeader {
      background-color: var(--suusad-white) !important;
      color: var(--suusad-dark) !important;
      border-bottom: 1px solid var(--suusad-line) !important;
      padding: 8px 14px !important;
      box-shadow: none !important;
    }

    #leftPanel > .basketHeader > span.boldText {
      color: var(--suusad-black) !important;
      font-weight: 800 !important;
      font-size: 24px !important;
      letter-spacing: -0.02em !important;
      padding-left: 4px !important;
    }

    #leftPanel .basketHeader button.lightBlueButton,
    #rightPanel .basketHeader button.lightBlueButton {
      background-color: var(--suusad-bg) !important;
      color: var(--suusad-dark) !important;
      border: 1px solid var(--suusad-line) !important;
      border-radius: 999px !important;
      font-weight: 700 !important;
      padding: 0 18px !important;
      height: 44px !important;
      box-shadow: none !important;
    }

    /* RED = Cancel / NO */
    #leftPanel .basketHeader button.transparentButton,
    button.redButton {
      background-color: var(--suusad-red) !important;
      color: #ffffff !important;
      border: 0 !important;
      border-radius: 14px !important;
      font-weight: 800 !important;
      padding: 0 18px !important;
      height: 44px !important;
      box-shadow: 0 6px 14px rgba(228, 21, 29, 0.24) !important;
    }
    #leftPanel .basketHeader button.transparentButton span,
    #leftPanel .basketHeader button.transparentButton i {
      color: #ffffff !important;
    }

    /* ===== 5. ROUNDED CART ROWS (NO WRAPPING PRICE) ===== */
    #leftPanel > div:nth-child(2) .boldText {
      color: var(--suusad-muted) !important;
      font-weight: 600 !important;
    }

    #productList {
      background-color: transparent !important;
      padding: 14px !important;
    }

    #productList > div {
      background-color: var(--suusad-bg) !important;
      border: 1px solid var(--suusad-line) !important;
      border-radius: 16px !important;
      margin-bottom: 10px !important;
      padding: 14px 16px !important;
    }

    #productList span, #productList div {
      color: var(--suusad-dark) !important;
    }

    #productList [class*="price"],
    #productList [class*="Price"],
    #productList .boldText {
      white-space: nowrap !important;
      font-weight: 800 !important;
      color: var(--suusad-black) !important;
    }

    #rightPanel .boldText > span {
      color: var(--suusad-black) !important;
      font-weight: 800 !important;
      font-size: 20px !important;
    }

    /* Bottom-right MAKSA button: full-width crisp green */
    #rightPanel button.greenButton,
    button.greenButton,
    [class*="payButton"],
    [class*="PayButton"] {
      background-color: var(--suusad-green) !important;
      border-color: var(--suusad-green) !important;
      color: #ffffff !important;
      font-weight: 800 !important;
      font-size: 20px !important;
      letter-spacing: 0.04em !important;
      border-radius: 14px !important;
      min-height: 64px !important;
      width: 100% !important;
      max-width: 100% !important;
      margin: 0 !important;
      box-shadow: 0 10px 22px rgba(22, 163, 74, 0.28) !important;
    }

    /* Turn Erply's bottom blue "Tasuda 9.00 €" bar into clean white rounded dock */
    #leftPanel .totalPrice,
    #leftPanel .totalPriceBar,
    #leftPanel .basketFooter,
    #leftPanel > div:last-child {
      background-color: #ffffff !important;
      background-image: none !important;
      color: #181a1e !important;
      border-top: 1px solid var(--suusad-line) !important;
    }
    #leftPanel > div:last-child span,
    #leftPanel > div:last-child div,
    #leftPanel .totalPrice span,
    #leftPanel .totalPrice div {
      color: #181a1e !important;
      font-weight: 800 !important;
    }

    .button {
      border-radius: 12px !important;
      font-family: 'Montserrat', sans-serif !important;
    }

    button.lightBlueButton {
      background-color: var(--suusad-green) !important;
      border-color: var(--suusad-green) !important;
      color: #ffffff !important;
      border-radius: 12px !important;
      font-weight: 800 !important;
    }

    div[class*="modal"],
    div[class*="Modal"],
    div[class*="dialog"],
    div[class*="Dialog"] {
      border-radius: 20px !important;
      overflow: hidden !important;
    }
  `;
}

function injectHeaderLogo() {
  try {
    const bar = document.querySelector('.statusBar');
    if (!bar || bar.querySelector('.suusad-header-logo')) return;
    const img = document.createElement('img');
    img.src = LOGO_URL;
    img.alt = 'suusad.ee';
    img.className = 'suusad-header-logo';
    bar.insertBefore(img, bar.firstChild);
  } catch (_) {}
}

// 1-tap checkout: clicking MAKSE automatically clicks the single KAART button once
// so the payment goes straight to the Lane/3000 terminal with zero extra tap.
let autoClickCardUntil = 0;
let payClickBound = false;

function bindOneTapCardPayment() {
  if (payClickBound || typeof document === 'undefined') return;
  payClickBound = true;
  document.addEventListener('click', (e) => {
    try {
      const btn = e.target && e.target.closest ? e.target.closest('button.greenButton') : null;
      if (btn && btn.closest('#rightPanel')) {
        autoClickCardUntil = Date.now() + 4000;
      }
      // If user explicitly taps Back to cart, disarm auto-click immediately.
      const backBtn = e.target && e.target.closest ? e.target.closest('#leftPanel button.transparentButton') : null;
      if (backBtn) {
        autoClickCardUntil = 0;
      }
    } catch (_) {}
  }, true);
}

function maybeAutoSelectCardAndLocalize() {
  try {
    if (autoClickCardUntil > 0 && Date.now() < autoClickCardUntil) {
      const cardBtn = document.querySelector('#paymentOptions .cardPaymentButton button, #paymentOptions .cardPaymentButton > div, #paymentOptions .cardPaymentButton');
      if (cardBtn && cardBtn.offsetParent !== null) {
        autoClickCardUntil = 0;
        setTimeout(() => {
          try { cardBtn.click(); } catch (_) {}
        }, 120);
      }
    }

    // Translate "Apply your card" -> Estonian "Kasuta kaarditerminali →"
    const right = document.getElementById('rightPanel');
    if (right) {
      const walker = document.createTreeWalker(right, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue && node.nodeValue.trim() === 'Apply your card') {
          node.nodeValue = 'Kasuta kaarditerminali →';
        }
      }
    }
  } catch (_) {}
}

function styleInlineElements() {
  try {
    injectHeaderLogo();
    bindOneTapCardPayment();
    maybeAutoSelectCardAndLocalize();
    const left = document.getElementById('leftPanel');
    if (left) {
      left.querySelectorAll('div').forEach((el) => {
        const computedBg = window.getComputedStyle(el).backgroundColor || '';
        const isBlue = computedBg.includes('61, 148, 246') || computedBg.includes('0, 122, 255') || computedBg.includes('33, 150, 243') || computedBg.includes('51, 153, 255') || (el.textContent && el.textContent.includes('Tasuda') && el.getBoundingClientRect().height < 110 && el.getBoundingClientRect().height > 30);
        if (isBlue) {
          el.style.setProperty('background-color', '#ffffff', 'important');
          el.style.setProperty('color', '#181a1e', 'important');
          el.style.setProperty('border-top', '1px solid #e5e8ed', 'important');
          el.querySelectorAll('span, div').forEach((child) => {
            child.style.setProperty('color', '#181a1e', 'important');
            child.style.setProperty('font-weight', '800', 'important');
          });
        }
      });
    }
  } catch (_) {}
}

function preloadAssets() {
  try {
    new Image().src = WELCOME_IMG_URL;
    new Image().src = LOGO_URL;
  } catch (_) {}
}

let fullscreenBound = false;
function bindFirstTapFullscreen() {
  if (fullscreenBound || typeof document === 'undefined') return;
  fullscreenBound = true;
  const tryEnterFullscreen = () => {
    try {
      if (document.fullscreenElement) return;
      const el = document.documentElement;
      if (el && el.requestFullscreen) {
        const res = el.requestFullscreen();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      }
    } catch (_) {}
  };
  document.addEventListener('pointerdown', tryEnterFullscreen, { passive: true, capture: true });
}

let observerStarted = false;
function startObserver() {
  if (observerStarted || typeof MutationObserver === 'undefined') return;
  observerStarted = true;
  styleInlineElements();
  const obs = new MutationObserver(() => styleInlineElements());
  obs.observe(document.documentElement, { childList: true, subtree: true });
}

export default function suusadScoPlugin(/* store, state, action */) {
  try {
    injectAssets();
    preloadAssets();
    bindFirstTapFullscreen();
    startObserver();
    console.log('[suusad-sco-plugin] v6 vertical card theme loaded');
  } catch (err) {
    console.warn('[suusad-sco-plugin] error:', err);
  }
}

try {
  if (typeof document !== 'undefined') {
    injectAssets();
    preloadAssets();
    bindFirstTapFullscreen();
    startObserver();
  }
} catch (_) {}
