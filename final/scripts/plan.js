const params = new URLSearchParams(window.location.search);
const summary = document.querySelector('#plan-summary');
const fields = [
  { key: 'name', label: 'First name' },
  { key: 'experience', label: 'Experience' },
  { key: 'style', label: 'Preferred style' },
  { key: 'session', label: 'Session length' },
  { key: 'notes', label: 'My first goal' }
];
if (!params.get('name')) {
  summary.textContent = `Complete the starting-plan form to see your choices here.`;
} else {
  fields.forEach((field) => {
    const p = document.createElement('p');
    p.textContent = `${field.label}: ${params.get(field.key) || 'Not provided'}`;
    summary.appendChild(p);
  });
  const goals = document.createElement('p');
  goals.textContent = `Practice goals: ${params.getAll('goals').join(', ') || 'Not selected'}`;
  summary.appendChild(goals);
  const tip = document.createElement('p');
  tip.textContent = `${params.get('style') === 'Real-time' ? 'Start by practicing controls and resource gathering in a tutorial.' : 'Start with one tutorial mission and compare your options before each move.'}`;
  summary.appendChild(tip);
}
