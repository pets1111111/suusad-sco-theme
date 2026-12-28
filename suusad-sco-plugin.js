// SUUSAD.EE unified light theme plugin for Erply Self-Checkout (sco.erply.com)
// Visual-only ES module: never modifies scanner, cart calculations, pricing, or swedbankIngenico EFT logic.

const WELCOME_IMG_URL = 'https://suusad.ee/wp-content/uploads/2026/12/suusad-sco-avakuva.png';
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

    /* ===== 1. FULL-SCREEN UNIFIED LIGHT WELCOME SCREEN ===== */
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

    /* ===== 2. TOP BAR (HELP, Skanni, Makse, Valmis): CLEAN WHITE + RED STRIPE ===== */
    .statusBar {
      background-color: var(--suusad-white) !important;
      color: var(--suusad-dark) !important;
      border-top: 5px solid var(--suusad-red) !important;
      border-bottom: 1px solid var(--suusad-line) !important;
      box-shadow: 0 2px 10px rgba(17, 24, 39, 0.05) !important;
    }

    .statusBar span,
    .statusBar div,
    .statusBar button {
      color: var(--suusad-dark) !important;
    }

    .statusBarItemLeft {
      border-right: 1px solid var(--suusad-line) !important;
    }

    .statusBarItemRight {
      border-left: 1px solid var(--suusad-line) !important;
    }

    /* Hide Erply's harsh blue chevron triangles & give icons dark tint on light header */
    .statusBar > div[style*="position: absolute"] > div > div:first-child,
    .statusBar > div[style*="position: absolute"] > div > div:last-child {
      border-color: transparent !important;
      display: none !important;
    }

    .statusBar > div[style*="position: absolute"] > div {
      border-radius: 999px !important;
      margin: 10px 4px !important;
      height: calc(100% - 20px) !important;
      padding: 0 18px !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 6px !important;
      font-weight: 700 !important;
    }

    .statusBar > div[style*="position: absolute"] > div[style*="0.2"] {
      background-color: var(--suusad-red-soft) !important;
      color: var(--suusad-red) !important;
    }

    .statusBar > div[style*="position: absolute"] > div[style*="0.2"] span {
      color: var(--suusad-red) !important;
      font-weight: 800 !important;
    }

    .statusBar img {
      filter: brightness(0) saturate(100%) opacity(0.75) !important;
    }

    /* ===== 3. SUBBAR (Ostukorv, KLIENT, TÜHISTA TEHING, LISA TOODE) ===== */
    .basketHeader {
      background-color: var(--suusad-white) !important;
      color: var(--suusad-dark) !important;
      border-bottom: 1px solid var(--suusad-line) !important;
      padding: 6px 10px !important;
      box-shadow: 0 2px 6px rgba(17, 24, 39, 0.03) !important;
    }

    #leftPanel > .basketHeader > span.boldText {
      color: var(--suusad-black) !important;
      font-weight: 800 !important;
      font-size: 22px !important;
      letter-spacing: -0.01em !important;
    }

    /* Secondary buttons (KLIENT, LISA TOODE): soft rounded light gray pills */
    #leftPanel .basketHeader button.lightBlueButton,
    #rightPanel .basketHeader button.lightBlueButton {
      background-color: var(--suusad-bg) !important;
      color: var(--suusad-dark) !important;
      border: 1px solid var(--suusad-line) !important;
      border-radius: 12px !important;
      font-weight: 700 !important;
      box-shadow: none !important;
    }

    /* Cancel / NO buttons: SUUSAD.EE red (#e4151d), rounded */
    #leftPanel .basketHeader button.transparentButton,
    button.redButton {
      background-color: var(--suusad-red) !important;
      color: #ffffff !important;
      border: 0 !important;
      border-radius: 12px !important;
      font-weight: 800 !important;
      padding: 0 16px !important;
      box-shadow: 0 6px 14px rgba(228, 21, 29, 0.22) !important;
    }

    #leftPanel .basketHeader button.transparentButton span,
    #leftPanel .basketHeader button.transparentButton i {
      color: #ffffff !important;
    }

    /* ===== 4. PANELS & ROUNDED CARDS ===== */
    #leftPanel {
      background-color: var(--suusad-bg) !important;
      border-right: 1px solid var(--suusad-line) !important;
      box-shadow: 2px 0 14px rgba(17, 24, 39, 0.05) !important;
    }

    #leftPanel > div:nth-child(2) .boldText {
      color: var(--suusad-muted) !important;
      font-weight: 600 !important;
    }

    #productList {
      background-color: transparent !important;
      padding: 12px !important;
    }

    #productList > div {
      background-color: var(--suusad-white) !important;
      border: 1px solid var(--suusad-line) !important;
      border-radius: 16px !important;
      margin-bottom: 10px !important;
      padding: 12px 14px !important;
      box-shadow: 0 4px 12px rgba(17, 24, 39, 0.04) !important;
    }

    #productList span,
    #productList div {
      color: var(--suusad-dark) !important;
    }

    /* Prevent prices from wrapping onto 2 lines (3.00 / €) */
    #productList [class*="price"],
    #productList [class*="Price"],
    #productList .boldText {
      white-space: nowrap !important;
      font-weight: 800 !important;
      color: var(--suusad-black) !important;
    }

    #rightPanel {
      background-color: var(--suusad-bg) !important;
    }

    #rightPanel .boldText > span {
      color: var(--suusad-black) !important;
      font-weight: 800 !important;
    }

    /* ===== 5. GREEN = YES / PAY, RED = NO / CANCEL ===== */
    #rightPanel button.greenButton,
    button.greenButton,
    [class*="payButton"],
    [class*="PayButton"] {
      background-color: var(--suusad-green) !important;
      border-color: var(--suusad-green) !important;
      color: #ffffff !important;
      font-weight: 800 !important;
      font-size: 18px !important;
      letter-spacing: 0.03em !important;
      border-radius: 14px !important;
      min-height: 58px !important;
      box-shadow: 0 10px 22px rgba(22, 163, 74, 0.28) !important;
    }

    /* Rounded primary modal buttons (e.g. TEHING HAKKAB AEGUMA: EI = red, JAH = green) */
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

    /* Modal cards rounded */
    div[class*="modal"],
    div[class*="Modal"],
    div[class*="dialog"],
    div[class*="Dialog"] {
      border-radius: 20px !important;
      overflow: hidden !important;
    }
  `;
}

// Restyle Erply's inline-styled blue bottom total bar ("Tasuda 3.00 €") to clean white rounded dock.
function styleInlineElements() {
  try {
    const left = document.getElementById('leftPanel');
    if (left) {
      left.querySelectorAll('div').forEach((el) => {
        const bg = el.style && el.style.backgroundColor;
        if (bg && (bg.includes('61, 148, 246') || bg.toLowerCase() === '#3d94f6')) {
          el.style.setProperty('background-color', '#ffffff', 'important');
          el.style.setProperty('color', '#181a1e', 'important');
          el.style.setProperty('border-top', '2px solid #e5e8ed', 'important');
          el.style.setProperty('border-radius', '20px 20px 0 0', 'important');
          el.style.setProperty('box-shadow', '0 -6px 20px rgba(17, 24, 39, 0.06)', 'important');
          el.querySelectorAll('span, div').forEach((child) => {
            child.style.setProperty('color', '#181a1e', 'important');
            child.style.setProperty('font-weight', '800', 'important');
          });
        }
      });
    }
  } catch (_) {}
}

function preloadWelcomeImage() {
  try {
    const img = new Image();
    img.src = WELCOME_IMG_URL;
  } catch (_) {}
}

// Auto-enter fullscreen on first tap so Chrome tabs/address bar hide cleanly.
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
    preloadWelcomeImage();
    bindFirstTapFullscreen();
    startObserver();
    console.log('[suusad-sco-plugin] v5 unified light theme loaded');
  } catch (err) {
    console.warn('[suusad-sco-plugin] error:', err);
  }
}

try {
  if (typeof document !== 'undefined') {
    injectAssets();
    preloadWelcomeImage();
    bindFirstTapFullscreen();
    startObserver();
  }
} catch (_) {}
