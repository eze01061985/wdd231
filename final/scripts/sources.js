import { loadGames } from './data.js';
async function showSources() {
  try {
    const games = await loadGames();
    games.forEach((game) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = game.url;
      link.textContent = `${game.name} — official store information and artwork`;
      item.appendChild(link);
      document.querySelector('#source-list').appendChild(item);
    });
  } catch {
    document.querySelector('#sources-status').textContent = `The source list could not load. Please reload this page.`;
  }
}
showSources();
