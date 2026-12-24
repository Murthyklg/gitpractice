const loginForm = document.createElement('form');
loginForm.className = 'login-form';
loginForm.innerHTML = `
  <h2>Login</h2>
  <label>
    Email
    <input type="email" name="email" placeholder="Enter your email" required>
  </label>
  <label>
    Password
    <input type="password" name="password" placeholder="Enter your password" required minlength="6">
  </label>
  <button type="submit">Log in</button>
  <p class="login-message" role="status"></p>
`;

document.body.appendChild(loginForm);

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const email = formData.get('email');
  const message = loginForm.querySelector('.login-message');

  message.textContent = `Welcome back, ${email}!`;
});