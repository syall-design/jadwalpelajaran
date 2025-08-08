const form = document.querySelector('#loginForm');
const errorDiv = document.querySelector('#error');

form.addEventListener('submit', e => {
  e.preventDefault();

  const username = form.username.value.trim();
  const password = form.password.value.trim();

  let admins = JSON.parse(localStorage.getItem('adminUsers')) || [];

  const admin = admins.find(u => u.username === username && u.password === password);

  if (admin) {
    localStorage.setItem('isAdminLoggedIn', 'true');
    window.location.href = 'admin.html';
  } else {
    errorDiv.textContent = 'Username atau password salah!';
    errorDiv.classList.add('error');
  }
});
