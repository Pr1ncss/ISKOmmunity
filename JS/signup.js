const signupForm = document.getElementById('signup-form');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm-password');
const formStatus = document.getElementById('form-status');

function validatePasswordMatch() {
  confirmPassword.setCustomValidity(
    confirmPassword.value && confirmPassword.value !== password.value
      ? 'Passwords do not match.'
      : ''
  );
}

password.addEventListener('input', validatePasswordMatch);
confirmPassword.addEventListener('input', validatePasswordMatch);

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  validatePasswordMatch();
  if (!signupForm.reportValidity()) return;
  formStatus.textContent = 'Your details are valid. Account creation is not connected yet.';
});

signupForm.addEventListener('input', () => {
  formStatus.textContent = '';
});
