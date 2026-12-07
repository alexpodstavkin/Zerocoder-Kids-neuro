(() => {
  const dialog = document.querySelector('#local-course-dialog');
  if (!dialog) return;

  const startSelector = '[data-analytics-info="entityType=lecture-cta-button"], [data-registration-trigger]';
  const closeButton = dialog.querySelector('.local-course-dialog__close');
  let trigger;

  function openDialog(button) {
    if (dialog.open) return;
    trigger = button;
    dialog.showModal();
  }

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
  dialog.addEventListener('close', () => trigger?.focus());
})();
