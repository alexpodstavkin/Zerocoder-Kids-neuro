import russian from "./vendor/i18n/index.js";
import countryNames from "./country-names.js";
import masks from "./phone-masks.js";

const form = document.querySelector("#registration");
const fullName = document.querySelector("#full-name");
const phone = document.querySelector("#phone");
const email = document.querySelector("#email");
const privacy = document.querySelector("#privacy");
const status = document.querySelector("#form-status");
const countryInput = window.intlTelInput(phone, {
  initialCountry: "ru",
  countryOrder: ["ru", "by", "kz"],
  nationalMode: false,
  formatAsYouType: false,
  formatOnDisplay: false,
  autoPlaceholder: "off",
  i18n: { ...russian, ...countryNames },
});

const countryMenu = phone.parentElement;
countryMenu.querySelector('[data-country-code="kz"]')?.classList.add("iti__last-preferred");

const digitsOnly = value => value.replace(/\D/g, "");
const slotCount = mask => mask.split("#").length - 1;

function displayMask(mask, dialCode) {
  if (!mask.startsWith(`+${dialCode}`)) return mask;
  const suffix = mask.slice(dialCode.length + 1);
  return `+${dialCode}${suffix.replace(/\[[^\]]+\]|\d/g, "#")}`;
}

function selection(country, value) {
  const availableMasks = masks[country.iso2] || [`+${country.dialCode} ##########`];
  const digits = digitsOnly(value);
  let normalized = value;
  if (country.iso2 === "ru" && !value.startsWith("+") && digits.length === 11 && digits.startsWith("8")) {
    normalized = `+7${digits.slice(1)}`;
  }

  const options = availableMasks.map(template => {
    const mask = displayMask(template, country.dialCode);
    const prefix = country.dialCode;
    const number = digitsOnly(normalized);
    const localDigits = normalized.startsWith("+")
      ? number.slice(number.startsWith(prefix) ? prefix.length : country.dialCode.length)
      : number.length > slotCount(mask) && number.startsWith(prefix)
        ? number.slice(prefix.length)
        : number;
    return { mask, localDigits, slots: slotCount(mask) };
  }).sort((a, b) => a.slots - b.slots);
  return options.find(option => option.localDigits.length <= option.slots) || options.at(-1);
}

function updateMask(keepCaret = false) {
  const country = countryInput.getSelectedCountryData();
  if (!country.iso2) return;

  const start = phone.selectionStart;
  const before = digitsOnly(phone.value.slice(0, start)).length;
  const digitCount = digitsOnly(phone.value).length;
  const { mask, localDigits } = selection(country, phone.value);
  const number = [...localDigits];
  phone.value = mask.replace(/#/g, () => number.shift() || "_");

  if (keepCaret) {
    const seen = Math.max(0, before - (digitCount - localDigits.length));
    const slots = [...mask.matchAll(/#/g)];
    const position = slots[seen]?.index ?? phone.value.length;
    phone.setSelectionRange(position, position);
  }
}

function chooseCountry() {
  const country = countryInput.getSelectedCountryData();
  phone.value = `+${country.dialCode}`;
  updateMask();
}

phone.addEventListener("countrychange", () => {
  queueMicrotask(() => updateMask());
});
phone.addEventListener("input", () => updateMask(true));
phone.addEventListener("focus", () => {
  const firstSlot = phone.value.indexOf("_");
  if (firstSlot !== -1 && phone.selectionStart === phone.value.length) {
    phone.setSelectionRange(firstSlot, firstSlot);
  }
});
phone.addEventListener("keydown", event => {
  if (event.key !== "Backspace" || phone.selectionStart !== phone.selectionEnd) return;
  const lastDigit = phone.value.slice(0, phone.selectionStart).search(/\d[^\d]*$/);
  const firstSlot = selection(countryInput.getSelectedCountryData(), phone.value).mask.indexOf("#");
  if (lastDigit < firstSlot || lastDigit === phone.selectionStart - 1) return;
  event.preventDefault();
  phone.setRangeText("", lastDigit, lastDigit + 1, "start");
  updateMask(true);
});

function setStatus(message, invalid) {
  status.textContent = message;
  status.hidden = !message;
  status.classList.toggle("is-error", invalid);
}

form.addEventListener("input", event => {
  event.target.removeAttribute("aria-invalid");
  setStatus("", false);
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const country = countryInput.getSelectedCountryData();
  const { slots, localDigits } = selection(country, phone.value);
  const checks = [
    [fullName, Boolean(fullName.value.trim()), "Введите ваше имя."],
    [phone, localDigits.length === slots, "Проверьте правильность номера телефона."],
    [email, email.validity.valid, "Введите корректный электронный адрес."],
    [privacy, privacy.checked, "Подтвердите согласие на обработку персональных данных."],
  ];

  const firstError = checks.find(([, valid]) => !valid);
  for (const [field, valid] of checks) {
    if (valid) field.removeAttribute("aria-invalid");
    else field.setAttribute("aria-invalid", "true");
  }
  if (firstError) {
    const [field, , message] = firstError;
    field.focus();
    setStatus(message, true);
    return;
  }

  form.reset();
  countryInput.setCountry("ru");
  chooseCountry();
  setStatus("Поля заполнены корректно. Это локальная проверка формы.", false);
});

chooseCountry();
