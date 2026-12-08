(() => {
  'use strict';

  function initRegistrationCountdown() {
    const countdown = document.querySelector('[data-registration-countdown]');
    if (!countdown) return;

    const label = countdown.querySelector('.registration-countdown__label');
    const display = countdown.querySelector('.registration-countdown__time');
    const storageKey = 'zerocoder-claude:registration-countdown-deadline';
    const durationMs = 9 * 60 * 60 * 1000;
    let deadline = Date.now() + durationMs;

    try {
      const savedDeadline = Number(localStorage.getItem(storageKey));
      if (Number.isFinite(savedDeadline) && savedDeadline > 0) {
        deadline = savedDeadline;
      } else {
        localStorage.setItem(storageKey, String(deadline));
      }
    } catch {
      // The timer keeps running for this visit if storage is unavailable.
    }

    function update() {
      const remainingMs = Math.max(0, deadline - Date.now());
      const seconds = Math.ceil(remainingMs / 1000);
      display.textContent = [
        Math.floor(seconds / 3600),
        Math.floor(seconds / 60) % 60,
        seconds % 60,
      ].map((part) => String(part).padStart(2, '0')).join(':');

      if (remainingMs === 0) {
        label.textContent = 'Отсчёт завершён';
        return;
      }

      window.setTimeout(update, remainingMs % 1000 || 1000);
    }

    update();
  }

  function initStickyActions() {
    const hero = document.querySelector('._ctaButtonWrapper_tqpd2_27');
    const sticky = document.querySelector('._animated_youjc_3[data-is-full-on-mobile="true"]');
    if (hero && sticky) {
      const update = () => {
        const show = hero.getBoundingClientRect().bottom < 0;
        const animation = show ? 'show' : 'hide';
        if (sticky.dataset.animationName !== animation) sticky.dataset.animationName = animation;
        if (sticky.inert === show) sticky.inert = !show;
      };
      new IntersectionObserver(update).observe(hero);
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
    }
  }

  initRegistrationCountdown();
  initStickyActions();
})();
