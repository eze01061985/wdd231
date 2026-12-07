export async function loadGames() {
  const response = await fetch('data/games.json');
  if (!response.ok) {
    throw new Error(`Could not load games: ${response.status}`);
  }
  return await response.json();
}
