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

  function initCompanyLogos() {
    const viewport = document.querySelector('.zc-evidence__logos-viewport');
    const toggle = document.querySelector('.zc-evidence__logos-toggle');
    const logos = viewport?.querySelector('.zc-evidence__logos');
    if (!logos?.firstElementChild || !toggle) return;

    const first = logos.firstElementChild;
    const copies = Array.from(logos.children, (logo) => {
      const copy = logo.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      return copy;
    });
    logos.append(...copies);

    const pixelsPerSecond = 120;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let paused = motionPreference.matches;
    let visible = false;
    let hovered = false;
    let touching = false;
    let resumeAt = 0;
    let frame = 0;
    let lastTime;
    let fraction = 0;
    let loopWidth = 0;

    function advance(now) {
      if (lastTime !== undefined && now >= resumeAt && !touching && loopWidth > 0) {
        fraction += Math.min(now - lastTime, 50) * pixelsPerSecond / 1000;
        const pixels = Math.floor(fraction);
        if (pixels > 0) {
          viewport.scrollLeft = (viewport.scrollLeft + pixels) % loopWidth;
          fraction -= pixels;
        }
      }
      lastTime = now;
      frame = window.requestAnimationFrame(advance);
    }

    function syncAnimation() {
      const shouldMove = visible && !paused && !hovered && !document.hidden
        && !viewport.matches(':focus-visible');
      if (shouldMove && !frame) frame = window.requestAnimationFrame(advance);
      if (!shouldMove && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
        lastTime = undefined;
      }
    }

    function setPaused(value) {
      paused = value;
      toggle.dataset.paused = String(paused);
      toggle.setAttribute('aria-label', paused ? 'Запустить прокрутку логотипов' : 'Остановить прокрутку логотипов');
      syncAnimation();
    }

    new ResizeObserver(() => {
      loopWidth = copies[0].offsetLeft - first.offsetLeft;
    }).observe(logos);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    }, { threshold: 0.25 }).observe(viewport);

    viewport.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      hovered = true;
      syncAnimation();
    });
    viewport.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      hovered = false;
      syncAnimation();
    });
    viewport.addEventListener('touchstart', () => { touching = true; }, { passive: true });
    const endTouch = () => {
      touching = false;
      resumeAt = performance.now() + 1800;
    };
    viewport.addEventListener('touchend', endTouch, { passive: true });
    viewport.addEventListener('touchcancel', endTouch, { passive: true });
    viewport.addEventListener('wheel', (event) => {
      if (event.deltaX || event.shiftKey) resumeAt = performance.now() + 1800;
    }, { passive: true });
    viewport.addEventListener('focus', syncAnimation);
    viewport.addEventListener('blur', syncAnimation);
    document.addEventListener('visibilitychange', syncAnimation);
    toggle.addEventListener('click', () => setPaused(!paused));
    motionPreference.addEventListener('change', (event) => setPaused(event.matches));
    setPaused(paused);
    toggle.hidden = false;
  }

  initRegistrationCountdown();
  initStickyActions();
  initCompanyLogos();
})();
