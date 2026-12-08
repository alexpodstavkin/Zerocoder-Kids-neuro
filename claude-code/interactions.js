(() => {
  'use strict';

  function initRegistrationCountdown() {
    const countdowns = Array.from(document.querySelectorAll('[data-registration-countdown]'), (countdown) => {
      const label = countdown.querySelector('.registration-countdown__label');
      return {
        label,
        initialLabel: label.textContent,
        display: countdown.querySelector('.registration-countdown__time'),
      };
    });
    if (!countdowns.length) return;

    const storageKey = 'zerocoder-claude:registration-countdown-deadline';
    const durationMs = 9 * 60 * 60 * 1000;
    let activeDay;
    let deadline;
    let tick;

    function deadlineForDay(now, day) {
      const nextDeadline = now + durationMs;
      try {
        const savedDeadline = Number(localStorage.getItem(storageKey));
        const startedAt = savedDeadline - durationMs;
        if (startedAt > 0 && startedAt <= now && new Date(startedAt).toDateString() === day) {
          return savedDeadline;
        }
        localStorage.setItem(storageKey, String(nextDeadline));
      } catch {
        // The timer keeps running for this visit if storage is unavailable.
      }
      return nextDeadline;
    }

    function update() {
      window.clearTimeout(tick);
      const now = new Date();
      const day = now.toDateString();
      if (activeDay !== day) {
        activeDay = day;
        deadline = deadlineForDay(now.getTime(), day);
      }

      const remainingMs = Math.max(0, deadline - now.getTime());
      const seconds = Math.ceil(remainingMs / 1000);
      const time = [
        Math.floor(seconds / 3600),
        Math.floor(seconds / 60) % 60,
        seconds % 60,
      ].map((part) => String(part).padStart(2, '0')).join(':');

      for (const { label, initialLabel, display } of countdowns) {
        const caption = remainingMs > 0 ? initialLabel : 'Отсчёт завершён';
        if (label.textContent !== caption) label.textContent = caption;
        if (display.textContent !== time) display.textContent = time;
      }

      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const untilMidnight = midnight.getTime() - now.getTime();
      const nextTick = remainingMs > 0 ? remainingMs % 1000 || 1000 : untilMidnight;
      tick = window.setTimeout(update, Math.min(nextTick, untilMidnight));
    }

    window.addEventListener('storage', (event) => {
      if (event.key !== storageKey) return;
      activeDay = undefined;
      update();
    });
    document.addEventListener('visibilitychange', update);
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
