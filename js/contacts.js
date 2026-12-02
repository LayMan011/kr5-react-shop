const feedbackForm = document.querySelector('#feedback-form');
const feedbackSuccess = document.querySelector('#feedback-success');

feedbackForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = Array.from(feedbackForm.elements);
  fields.forEach((field) => field.removeAttribute('aria-invalid'));

  if (!feedbackForm.checkValidity()) {
    fields.forEach((field) => {
      if (field.willValidate && !field.checkValidity()) field.setAttribute('aria-invalid', 'true');
    });
    feedbackForm.reportValidity();
    return;
  }

  feedbackForm.reset();
  feedbackSuccess.hidden = false;
});
