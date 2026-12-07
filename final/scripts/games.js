import { loadGames } from './data.js';

const list = document.querySelector('#game-list');
const status = document.querySelector('#game-status');
const storageStatus = document.querySelector('#storage-status');
const styleFilter = document.querySelector('#style-filter');
const favoritesOnly = document.querySelector('#favorites-only');
const dialog = document.querySelector('#game-dialog');
const featured = list.dataset.featured === 'true';
let games = [];
let favorites = [];

try {
  const saved = JSON.parse(localStorage.getItem('strategy-favorites') || '[]');
  if (Array.isArray(saved)) favorites = saved.filter((id) => Number.isInteger(id));
} catch {
  if (storageStatus) storageStatus.textContent = `Saved games are unavailable. You can still browse the collection.`;
}

function saveFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((savedId) => savedId !== id);
  } else {
    favorites.push(id);
  }
  try {
    localStorage.setItem('strategy-favorites', JSON.stringify(favorites));
    if (storageStatus) storageStatus.textContent = `${favorites.length} games saved on this device.`;
  } catch {
    if (storageStatus) storageStatus.textContent = `Changes will last for this visit only because browser storage is unavailable.`;
  }
  renderGames();
}

function openDetails(game) {
  document.querySelector('#dialog-title').textContent = `${game.name}`;
  document.querySelector('#dialog-description').textContent = `${game.description}`;
  document.querySelector('#dialog-tip').textContent = `Starting tip: ${game.tip}`;
  const link = document.querySelector('#dialog-source');
  link.href = game.url;
  link.textContent = `View ${game.name} on Steam`;
  dialog.showModal();
}

function renderGames() {
  let selected = games;
  if (featured) {
    selected = games.filter((game) => [590380, 813780].includes(game.id));
  } else {
    selected = games.filter((game) =>
      (styleFilter.value === 'all' || game.style === styleFilter.value) &&
      (!favoritesOnly.checked || favorites.includes(game.id)));
  }
  list.replaceChildren();
  selected.forEach((game) => {
    const card = document.createElement('article');
    card.className = 'game-card';
    card.innerHTML = `
      <img src="${game.image}" alt="Promotional artwork for ${game.name}" width="460" height="215" loading="lazy">
      <${featured ? 'h3' : 'h2'}>${game.name}</${featured ? 'h3' : 'h2'}>
      <p><strong>Style:</strong> ${game.style}</p>
      <p><strong>Platforms:</strong> ${game.platforms}</p>
      <p><strong>Mode:</strong> ${game.mode}</p>
      <div class="card-actions"><button type="button" class="details" aria-label="View details for ${game.name}">View Details</button>
      ${featured ? '' : `<button type="button" class="save" aria-pressed="${favorites.includes(game.id)}" aria-label="${favorites.includes(game.id) ? 'Saved' : 'Save Game'}: ${game.name}">${favorites.includes(game.id) ? 'Saved' : 'Save Game'}</button>`}</div>`;
    card.querySelector('.details').addEventListener('click', () => openDetails(game));
    if (!featured) card.querySelector('.save').addEventListener('click', () => saveFavorite(game.id));
    list.appendChild(card);
  });
  status.textContent = selected.length ? `${selected.length} ${featured ? 'featured games' : 'games shown'}.` : `No games match these filters. Try another style or save a game first.`;
}

async function start() {
  try {
    games = await loadGames();
    renderGames();
  } catch {
    status.textContent = `The game collection could not load. Please check your connection and reload this page.`;
  }
}

if (styleFilter) {
  const style = new URLSearchParams(window.location.search).get('style');
  if (['Turn-based', 'Real-time'].includes(style)) styleFilter.value = style;
  styleFilter.addEventListener('change', renderGames);
  favoritesOnly.addEventListener('change', renderGames);
}
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
start();
