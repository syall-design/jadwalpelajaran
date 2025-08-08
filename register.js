if (!localStorage.getItem('adminUsers')) {
  localStorage.setItem('adminUsers', JSON.stringify([
    { username: 'admin', password: 'admin123' }
  ]));
}

const form = document.querySelector('#registerForm');
const messageDiv = document.querySelector('#message');

form.addEventListener('submit', e => {
  e.preventDefault();

  const username = form.username.value.trim();
  const password = form.password.value.trim();
  const password2 = form.password2.value.trim();

  messageDiv.textContent = '';
  messageDiv.className = 'message';

  if (password !== password2) {
    messageDiv.textContent = 'Password dan konfirmasi harus sama!';
    messageDiv.classList.add('error');
    return;
  }

  if (password.length < 5) {
    messageDiv.textContent = 'Password minimal 5 karakter!';
    messageDiv.classList.add('error');
    return;
  }

  let admins = JSON.parse(localStorage.getItem('adminUsers')) || [];

  const exists = admins.some(u => u.username.toLowerCase() === username.toLowerCase());
  if (exists) {
    messageDiv.textContent = 'Username sudah digunakan, coba yang lain!';
    messageDiv.classList.add('error');
    return;
  }

  admins.push({ username, password });
  localStorage.setItem('adminUsers', JSON.stringify(admins));

  messageDiv.textContent = 'Registrasi berhasil! Redirect ke halaman login...';
  messageDiv.classList.add('success');

  setTimeout(() => {
    window.location.href = 'login.html';
  }, 2000);
});
