const sampleEmail = 'student@example.com';
const samplePassword = 'Isko123!';
const registeredEmailKey = 'iskommunity.registeredEmail';
const activeAccountKey = 'iskommunity.activeAccount';

function normalizeAccountEmail(email) {
  return email.trim().toLowerCase();
}

function localAccountKey(email) {
  return 'iskommunity.account.' + normalizeAccountEmail(email);
}

async function deriveAccountPassword(password, salt) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']
  );
  const result = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 }, key, 256
  );
  return Array.from(new Uint8Array(result), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function registerLocalAccount(email, password, details) {
  const key = localAccountKey(email);
  if (normalizeAccountEmail(email) === sampleEmail || localStorage.getItem(key) !== null) return false;
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const verifier = await deriveAccountPassword(password, salt);
  if (localStorage.getItem(key) !== null) return false;
  localStorage.setItem(key, JSON.stringify({ salt: Array.from(salt), verifier, ...details }));
  return true;
}

function readActiveAccountEmail() {
  try {
    return sessionStorage.getItem(activeAccountKey) || sampleEmail;
  } catch {
    return sampleEmail;
  }
}

function localProfileKey(email = readActiveAccountEmail()) {
  return email === sampleEmail ? 'iskommunity.profile' : 'iskommunity.profile.' + email;
}

function readLocalProfile(email = readActiveAccountEmail()) {
  const fallback = email === sampleEmail
    ? { displayName: 'Elliot56', bio: '“Salamat UP - reversed”' }
    : { displayName: email.split('@')[0].slice(0, 48), bio: '' };
  try {
    const account = email === sampleEmail ? null : JSON.parse(localStorage.getItem(localAccountKey(email)));
    const saved = JSON.parse(localStorage.getItem(localProfileKey(email)));
    return {
      displayName: saved?.displayName?.trim() || account?.nickname?.trim() || fallback.displayName,
      bio: typeof saved?.bio === 'string' ? saved.bio : fallback.bio,
      education: [account?.campus, account?.degree, account?.status].filter(Boolean).join(' · ')
    };
  } catch {
    return fallback;
  }
}

async function verifyLocalAccount(email, password) {
  if (normalizeAccountEmail(email) === sampleEmail) return password === samplePassword;
  const account = JSON.parse(localStorage.getItem(localAccountKey(email)));
  if (!account) return false;
  const verifier = await deriveAccountPassword(password, new Uint8Array(account.salt));
  return verifier === account.verifier;
}
