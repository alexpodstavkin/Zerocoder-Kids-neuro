(() => {
  'use strict';

  function fragment(html) {
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    return template.content.firstElementChild;
  }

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

    const support = document.querySelector('._button_8l4ap_6');
    if (!support) return;
    support.parentElement.dataset.animationName = 'show';
    const originalIcon = support.innerHTML;
    const links = fragment(templates.supportLinks);
    support.addEventListener('click', () => {
      const open = support.getAttribute('aria-expanded') !== 'true';
      support.setAttribute('aria-expanded', String(open));
      support.setAttribute('aria-label', open ? 'Закрыть меню поддержки' : 'Открыть меню поддержки');
      support.innerHTML = open ? templates.supportClose : originalIcon;
      if (open) support.before(links);
      else links.remove();
    });
  }

  const templates = {
    supportLinks: `
      <div class="_links_8l4ap_28">
        <a href="mailto:care@zerocoder.ru" class="_link_8l4ap_28" aria-label="Написать в поддержку">
          <span aria-hidden="true">✉</span>
        </a>
        <a href="https://t.me/zerocoder_v1" class="_link_8l4ap_28" target="_blank" rel="noopener noreferrer" aria-label="Зерокодер в Telegram">
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    `,
    supportClose: `
      <span class="_icon_1hfx1_1" data-size="match-text">
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" viewBox="0 0 25 25">
      <path fill-rule="evenodd" d="M5.293 5.293a1 1 0 0 1 1.414 0l5.793 5.792 5.793-5.792a1 1 0 1 1 1.414 1.414L13.914 12.5l5.793 5.793a1 1 0 0 1-1.414 1.414L12.5 13.914l-5.793 5.793a1 1 0 0 1-1.414-1.414l5.793-5.793-5.793-5.793a1 1 0 0 1 0-1.414" clip-rule="evenodd">
      </path>
      </svg>
      </span>
    `,
  };

  initRegistrationCountdown();
  initStickyActions();
})();
