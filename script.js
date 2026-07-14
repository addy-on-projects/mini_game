// ===== MINI GAME HUB — script.js =====
// Navigation, transitions, and loader logic

document.addEventListener('DOMContentLoaded', () => {

  // ── Page Loader ─────────────────────────────────────────────
  const loader = document.getElementById('page-loader');
  if (loader) {
    // Small delay so the loader is visibly shown before fading
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 600);
  }

  // ── Transition Overlay ───────────────────────────────────────
  const overlay = document.getElementById('transition-overlay');

  /**
   * Navigate to a URL with a fade-out transition.
   * @param {string} href - Destination URL
   */
  function navigateTo(href) {
    if (!overlay) {
      window.location.href = href;
      return;
    }
    overlay.classList.add('active');
    setTimeout(() => {
      window.location.href = href;
    }, 380);
  }

  // ── "Play Now" button navigation ─────────────────────────────
  document.querySelectorAll('[data-navigate]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.getAttribute('data-navigate');
      if (target) navigateTo(target);
    });
  });

  // ── Back button navigation ───────────────────────────────────
  document.querySelectorAll('[data-back]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.getAttribute('data-back') || 'index.html';
      navigateTo(target);
    });
  });

  // ── Hover sound effect (optional, silent if AudioContext blocked) ──
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        return null;
      }
    }
    return audioCtx;
  }

  /**
   * Play a subtle UI beep.
   * @param {number} freq - Frequency in Hz
   * @param {number} duration - Duration in seconds
   * @param {string} type - Oscillator type
   */
  function playTone(freq = 880, duration = 0.06, type = 'sine') {
    const ctx = getAudioContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Silently fail — audio is optional
    }
  }

  // Attach hover sounds to interactive elements
  document.querySelectorAll('.btn-play, .btn-back, .game-card').forEach(el => {
    el.addEventListener('mouseenter', () => playTone(1200, 0.05, 'sine'));
  });

  // ── Card click → navigate (whole card is clickable) ──────────
  document.querySelectorAll('.game-card[data-card-link]').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't double-fire if a button inside was clicked
      if (e.target.closest('[data-navigate]')) return;
      const href = card.getAttribute('data-card-link');
      if (href) navigateTo(href);
    });
  });

});
