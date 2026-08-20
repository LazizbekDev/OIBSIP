const form = document.getElementById('register-form');
const alertEl = document.getElementById('alert');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm');

if (isLoggedIn()) {
  window.location.replace('dashboard.html');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert(alertEl);

  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirm = confirmInput.value;

  [usernameInput, emailInput, passwordInput, confirmInput].forEach((el) =>
    el.classList.remove('invalid')
  );

  if (!username || !email || !password || !confirm) {
    if (!username) usernameInput.classList.add('invalid');
    if (!email) emailInput.classList.add('invalid');
    if (!password) passwordInput.classList.add('invalid');
    if (!confirm) confirmInput.classList.add('invalid');
    showAlert(alertEl, 'Please fill in all fields.');
    return;
  }

  if (username.length < 3) {
    usernameInput.classList.add('invalid');
    showAlert(alertEl, 'Username must be at least 3 characters.');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailInput.classList.add('invalid');
    showAlert(alertEl, 'Please enter a valid email address.');
    return;
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    passwordInput.classList.add('invalid');
    showAlert(alertEl, passwordError);
    return;
  }

  if (password !== confirm) {
    confirmInput.classList.add('invalid');
    showAlert(alertEl, 'Passwords do not match.');
    return;
  }

  const existsError = userExists(username, email);
  if (existsError) {
    showAlert(alertEl, existsError);
    return;
  }

  await registerUser({ username, email, password });
  showAlert(alertEl, 'Account created! Redirecting to login…', 'success');

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 900);
});
