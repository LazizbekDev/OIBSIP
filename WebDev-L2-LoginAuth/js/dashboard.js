const session = getSession();

if (!session) {
  window.location.replace('index.html');
} else {
  document.getElementById('user-name').textContent = session.username;
  document.getElementById('info-username').textContent = session.username;
  document.getElementById('info-email').textContent = session.email;
  document.getElementById('info-session').textContent = formatDate(session.loggedInAt);

  document.getElementById('logout-btn').addEventListener('click', () => {
    clearSession();
    window.location.href = 'index.html';
  });
}
