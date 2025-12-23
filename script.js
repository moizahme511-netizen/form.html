(() => {
  'use strict';

  const form = document.getElementById('userForm');

  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    // Success action (replace with backend/API later)
    alert('Form submitted successfully!');
    form.reset();
    form.classList.remove('was-validated');
  });
})();
