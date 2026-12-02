(() => {
  const formSelector = "#rec5674029801 form.t-form";

  function checkForm(event, form) {
    event.preventDefault();
    event.stopImmediatePropagation();

    const status = form.querySelector(".js-successbox");
    const validation = window.tildaForm;

    if (!validation?.validate || !form.querySelector(".js-phonemask-result")) {
      status.textContent = "Форма загружается. Попробуйте ещё раз.";
      status.setAttribute("role", "status");
      status.style.display = "block";
      return;
    }

    status.style.display = "none";
    status.textContent = "";
    validation.hideErrors(form);
    const errors = validation.validate(form);
    if (validation.showErrors(form, errors)) return;

    form.reset();
    status.textContent = "Поля заполнены корректно. Это локальная проверка формы.";
    status.setAttribute("role", "status");
    status.tabIndex = -1;
    status.style.display = "block";
    status.focus();
  }

  // Tilda sends directly from both the button click and the form submit handlers.
  document.addEventListener("click", (event) => {
    const button = event.target instanceof Element
      ? event.target.closest("button[type='submit'], input[type='submit']")
      : null;
    if (button?.form?.matches(formSelector)) checkForm(event, button.form);
  }, true);

  document.addEventListener("submit", (event) => {
    if (event.target instanceof HTMLFormElement && event.target.matches(formSelector)) {
      checkForm(event, event.target);
    }
  }, true);
})();
