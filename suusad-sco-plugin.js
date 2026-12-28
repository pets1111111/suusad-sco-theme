// SUUSAD.EE custom theme plugin for Erply Self-Checkout (sco.erply.com)
// Safe visual-only ES module: never modifies scanner, cart, pricing, or swedbankIngenico EFT logic.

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

  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    :root {
      --suusad-red: #e4151d;
      --suusad-red-dark: #c01017;
      --suusad-black: #111111;
      --suusad-dark: #222222;
      --suusad-text: #444444;
      --suusad-gray-bg: #f7f8f9;
      --suusad-gray-line: #e6e8ec;
    }

    html, body, #root {
      font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
    }

    /* Full-screen SUUSAD.EE Estonian welcome screen on .touchToStartWrapper.
       Keeps the underlying wrapper clickable so Erply's native start & barcode handlers work normally. */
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

    /* Keep top bar & active checkout aligned with suusad.ee brand colors */
    header,
    .header,
    [class*="Header_header"],
    [class*="AppHeader"] {
      background-color: var(--suusad-black) !important;
      border-bottom: 3px solid var(--suusad-red) !important;
    }

    /* Primary red accent on pay / confirmation actions */
    [class*="payButton"],
    [class*="PayButton"],
    button[class*="primary"] {
      background-color: var(--suusad-red) !important;
      border-color: var(--suusad-red) !important;
      color: #ffffff !important;
    }
  `;
  document.head.appendChild(style);
}

// Preload welcome image so transitions back to idle screen are instant.
function preloadWelcomeImage() {
  try {
    const img = new Image();
    img.src = WELCOME_IMG_URL;
  } catch (_) {}
}

// Enter borderless fullscreen on first user gesture so Chrome chrome/tabs & taskbar hide automatically.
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

export default function suusadScoPlugin(/* store, state, action */) {
  try {
    injectAssets();
    preloadWelcomeImage();
    bindFirstTapFullscreen();
    console.log('[suusad-sco-plugin] theme loaded');
  } catch (err) {
    console.warn('[suusad-sco-plugin] error:', err);
  }
}

// Also run safely if evaluated directly as a classic script in some SCO versions.
try {
  if (typeof document !== 'undefined') {
    injectAssets();
    preloadWelcomeImage();
    bindFirstTapFullscreen();
  }
} catch (_) {}
