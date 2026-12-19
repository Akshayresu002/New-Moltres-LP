const nav = document.querySelector('#navMenu');
document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', () => {
  if (nav?.classList.contains('show') && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
}));

const form = document.querySelector('#bookingForm');
const success = document.querySelector('#bookingSuccess');
const requiredFields = [...document.querySelectorAll('#bookingForm input[required]')];
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
const dateInput = document.querySelector('#date');
if (dateInput) dateInput.min = today.toISOString().slice(0, 10);

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  let valid = true;
  requiredFields.forEach((field) => {
    const fieldValid = field.value.trim().length > 0;
    field.classList.toggle('is-invalid', !fieldValid);
    if (!fieldValid) valid = false;
  });
  if (!valid) return;
  form.querySelectorAll('input, select, button').forEach((field) => field.setAttribute('disabled', 'disabled'));
  form.querySelector('.form-title')?.classList.add('d-none');
  form.querySelector('.row')?.classList.add('d-none');
  success?.classList.remove('d-none');
  success?.classList.add('d-flex');
});

requiredFields.forEach((field) => field.addEventListener('input', () => field.classList.remove('is-invalid')));
