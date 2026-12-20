const themeButton = document.querySelector('nav button');

themeButton.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.textContent = dark ? '☀' : '☾';
});
