const signupForm = document.getElementById('signup-form');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm-password');
const formStatus = document.getElementById('form-status');

function validatePasswordMatch() {
  confirmPassword.setCustomValidity(
    confirmPassword.value && confirmPassword.value !== password.value
      ? interfaceText('Passwords do not match.')
      : ''
  );
}

password.addEventListener('input', validatePasswordMatch);
confirmPassword.addEventListener('input', validatePasswordMatch);

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  validatePasswordMatch();
  if (!signupForm.reportValidity()) return;
  formStatus.textContent = 'Registration is unavailable. Return to Log in and use the sample account.';
});

signupForm.addEventListener('input', () => {
  formStatus.textContent = '';
});
