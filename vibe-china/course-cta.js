(() => {
  const dialog = document.querySelector('#local-course-dialog');
  if (!dialog) return;

  const startSelector = '[data-analytics-info="entityType=lecture-cta-button"], [data-registration-trigger]';
  const closeButton = dialog.querySelector('.local-course-dialog__close');
  const widget = dialog.querySelector('.local-course-dialog__widget');
  const frame = dialog.querySelector('.local-course-dialog__frame');
  const fallback = dialog.querySelector('.local-course-dialog__fallback a');
  const widgetUrl = new URL(fallback.href);
  const forwardedParams = [
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
    'gcpc', 'gcao', 'from', 'cl_uid', 'transaction_id',
  ];
  let trigger;
  let loadTimeout;

  function loadForm() {
    const url = new URL(widgetUrl);
    url.searchParams.set('loc', 'https://web.zerocoder.ru/vibe-china/');
    const query = new URLSearchParams(window.location.search);
    for (const key of forwardedParams) {
      if (query.has(key)) url.searchParams.set(key, query.get(key));
    }

    widget.dataset.state = 'loading';
    fallback.href = url.href;
    frame.src = url.href;
    loadTimeout = window.setTimeout(() => {
      widget.dataset.state = 'error';
    }, 15000);
  }

  function openDialog(button) {
    if (dialog.open) return;
    trigger = button;
    dialog.showModal();
    if (widget.dataset.state === 'idle' || widget.dataset.state === 'error') loadForm();
  }

  window.addEventListener('message', (event) => {
    if (event.origin !== widgetUrl.origin || event.source !== frame.contentWindow) return;
    const { name, uniqName, iframeName, height } = event.data ?? {};
    if (typeof name !== 'string' || !name || uniqName !== name || typeof iframeName !== 'string') return;
    if (!Number.isFinite(height) || height < 1 || height > 6000) return;

    window.clearTimeout(loadTimeout);
    widget.style.height = `${Math.ceil(height)}px`;
    widget.dataset.state = 'ready';
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest(startSelector);
    if (button && !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      openDialog(button);
    }
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right
      || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) dialog.close();
  });
  dialog.addEventListener('close', () => trigger?.focus({ preventScroll: true }));
})();
