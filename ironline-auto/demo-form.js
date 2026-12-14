// Demo booking: this concept site sends nothing. system.js still checks every field and shows the errors;
// when all fields are valid this script stops the send and shows the "demo only" line instead.
document.querySelectorAll('form[data-demo]').forEach((form) => {
  const done = form.querySelector('[data-demo-done]');
  const fields = [...form.elements].filter((el) => el.matches('input, select, textarea'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!fields.every((el) => el.checkValidity())) { if (done) done.hidden = true; return; }
    if (done) { done.hidden = true; void done.offsetWidth; done.hidden = false; }
  }, true);
  fields.forEach((el) => el.addEventListener('input', () => { if (done) done.hidden = true; }));
});
