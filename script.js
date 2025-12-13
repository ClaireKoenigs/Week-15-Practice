document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('createForm');
  const container = document.getElementById('container');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const type = document.getElementById('elType').value || 'div';
    const text = document.getElementById('textContent').value || '';

    // Create the chosen element type
    const el = document.createElement(type);
    el.className = 'created';
    el.textContent = text;

    // Append to container
    container.appendChild(el);
  });
});