const form = document.getElementById('login-form');
const alertEl = document.getElementById('alert');
const identifierInput = document.getElementById('identifier');
const passwordInput = document.getElementById('password');

if (isLoggedIn()) {
  window.location.replace('dashboard.html');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert(alertEl);

  const identifier = identifierInput.value.trim();
  const password = passwordInput.value;

  identifierInput.classList.remove('invalid');
  passwordInput.classList.remove('invalid');

  if (!identifier || !password) {
    if (!identifier) identifierInput.classList.add('invalid');
    if (!password) passwordInput.classList.add('invalid');
    showAlert(alertEl, 'Please fill in all fields.');
    return;
  }

  const user = await authenticate(identifier, password);

  if (!user) {
    showAlert(alertEl, 'Invalid credentials. Please try again.');
    passwordInput.value = '';
    passwordInput.focus();
    return;
  }

  setSession(user);
  window.location.href = 'dashboard.html';
});
