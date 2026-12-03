const loginForm = document.getElementById('login-form');
const loginEmail = loginForm.elements.namedItem('email');
const loginPassword = loginForm.elements.namedItem('password');
const loginStatus = document.getElementById('login-status');
const sampleDialog = document.getElementById('sample-login');
const loginSubmit = loginForm.querySelector('button[type="submit"]');

try {
  const registeredEmail = sessionStorage.getItem(registeredEmailKey);
  if (registeredEmail) {
    sessionStorage.removeItem(registeredEmailKey);
    loginEmail.value = registeredEmail;
    loginStatus.textContent = 'Account created. Enter your password to log in.';
    loginPassword.focus();
  }
} catch {
  // The login form remains usable without session storage.
}

document.getElementById('sample-email').textContent = sampleEmail;
document.getElementById('sample-password').textContent = samplePassword;

function openSampleAccount(recovery) {
  document.getElementById('sample-login-notice').hidden = !recovery;
  sampleDialog.returnValue = '';
  sampleDialog.showModal();
}

document.getElementById('show-sample-account').addEventListener('click', () => openSampleAccount(false));
document.getElementById('forgot-password').addEventListener('click', () => openSampleAccount(true));
sampleDialog.addEventListener('close', () => {
  if (sampleDialog.returnValue !== 'fill') return;
  loginEmail.value = sampleEmail;
  loginPassword.value = samplePassword;
  loginStatus.textContent = '';
  loginSubmit.focus();
});

loginForm.addEventListener('input', () => {
  loginStatus.textContent = '';
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (loginSubmit.disabled) return;
  loginSubmit.disabled = true;
  try {
    if (await verifyLocalAccount(loginEmail.value, loginPassword.value)) {
      sessionStorage.setItem(activeAccountKey, normalizeAccountEmail(loginEmail.value));
      sessionStorage.setItem('iskommunity.loginTransition', '1');
      window.location.href = 'homepage.html';
      return;
    }
    loginStatus.textContent = 'The email or password is incorrect.';
  } catch {
    loginStatus.textContent = 'Could not check this account. Open this site over HTTPS or localhost and allow browser storage.';
  } finally {
    loginSubmit.disabled = false;
  }
});
