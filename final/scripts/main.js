const menuButton = document.querySelector('#menu-button');
const navigation = document.querySelector('#navigation');
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', `${open}`);
  menuButton.setAttribute('aria-label', `${open ? 'Close' : 'Open'} navigation`);
  menuButton.textContent = `${open ? '✕' : '☰'}`;
});
document.querySelector('#year').textContent = `${new Date().getFullYear()}`;
