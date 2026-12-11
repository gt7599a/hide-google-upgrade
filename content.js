// Hides Google's "Upgrade" button.
// The button is a Material 3 tonal button. Its inner spans (ripple and
// touch target) have no label, so we find the clickable parent and check
// its text. Other tonal buttons, like "Share", are left alone.

const LABEL = /^upgrade$/i;

function isUpgrade(el) {
  const text = (el.textContent || "").trim();
  const aria = (el.getAttribute("aria-label") || "").trim();
  return LABEL.test(text) || /^upgrade\b/i.test(aria);
}

function hideUpgrade(root = document) {
  // Start from the touch-target span the button always has.
  root
    .querySelectorAll('[class*="ButtonFilledTonal-button__touch"], [class*="Gm3WizRippleRipple"]')
    .forEach((span) => {
      const btn = span.closest('button, a, [role="button"]');
      if (btn && isUpgrade(btn)) btn.style.setProperty("display", "none", "important");
    });

  // Backup: any button or link labeled "Upgrade".
  root.querySelectorAll('button, a, [role="button"]').forEach((btn) => {
    if (btn.style.display !== "none" && isUpgrade(btn)) {
      btn.style.setProperty("display", "none", "important");
    }
  });
}

hideUpgrade();

// Google apps build their toolbars after load, so keep watching.
let pending = false;
new MutationObserver(() => {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    hideUpgrade();
  });
}).observe(document.documentElement, { childList: true, subtree: true });
