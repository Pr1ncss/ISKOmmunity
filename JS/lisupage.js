const loginForm = document.getElementById('login-form');
const loginEmail = loginForm.elements.namedItem('email');
const loginPassword = loginForm.elements.namedItem('password');
const loginStatus = document.getElementById('login-status');
const sampleDialog = document.getElementById('sample-login');
const sampleEmail = 'student@example.com';
const samplePassword = 'Isko123!';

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
  loginForm.querySelector('button[type="submit"]').focus();
});

loginForm.addEventListener('input', () => {
  loginStatus.textContent = '';
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (loginEmail.value.trim().toLowerCase() === sampleEmail && loginPassword.value === samplePassword) {
    window.location.href = 'homepage.html';
    return;
  }
  loginStatus.textContent = 'Use the email and password under Sample account.';
});
