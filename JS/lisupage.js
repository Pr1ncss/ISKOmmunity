document.getElementById('login-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  window.location.href = 'homepage.html';
});
