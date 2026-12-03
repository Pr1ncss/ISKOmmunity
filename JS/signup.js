const signupForm = document.getElementById('signup-form');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm-password');
const formStatus = document.getElementById('form-status');
const signupSubmit = signupForm.querySelector('button[type="submit"]');
const nicknameInput = signupForm.elements.namedItem('username');

function validatePasswordMatch() {
  confirmPassword.setCustomValidity(
    confirmPassword.value && confirmPassword.value !== password.value
      ? interfaceText('Passwords do not match.')
      : ''
  );
}

password.addEventListener('input', validatePasswordMatch);
confirmPassword.addEventListener('input', validatePasswordMatch);

signupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (signupSubmit.disabled) return;
  validatePasswordMatch();
  const nickname = nicknameInput.value.trim();
  nicknameInput.setCustomValidity(nickname ? '' : interfaceText('Enter a username.'));
  if (!signupForm.reportValidity()) return;
  const email = normalizeAccountEmail(signupForm.elements.namedItem('email').value);
  signupSubmit.disabled = true;
  try {
    const details = {
      nickname,
      campus: signupForm.elements.namedItem('campus').value,
      degree: signupForm.elements.namedItem('degree').value.trim(),
      status: signupForm.elements.namedItem('status').value
    };
    if (!await registerLocalAccount(email, password.value, details)) {
      formStatus.textContent = 'This email already has an account. Use a different email or log in.';
      return;
    }
    try {
      sessionStorage.setItem(registeredEmailKey, email);
    } catch {
      // The user can still enter their email on the login page.
    }
    window.location.href = 'lisupage.html';
  } catch {
    formStatus.textContent = 'Could not create the account. Open this site over HTTPS or localhost and allow browser storage.';
  } finally {
    signupSubmit.disabled = false;
  }
});

signupForm.addEventListener('input', () => {
  formStatus.textContent = '';
});
nicknameInput.addEventListener('input', () => nicknameInput.setCustomValidity(''));
