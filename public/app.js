const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
nav.onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false);
});
const examples = [
  'RCA Auto · Salva le tariffe per le autovetture e confrontati con la rete sulle alternative per i rinnovi.',
  'Moto · Cerchi una soluzione per chi usa la moto solo in estate? Chiedi ai colleghi quali tariffe prevedono la sospensione.',
  'Autocarri · Trova intermediari che lavorano con i veicoli commerciali, dai furgoni ai mezzi pesanti.',
  'Camper · Confrontati con chi segue i camperisti sulle esigenze di chi viaggia all’estero.',
  'CVT · Esplora con i colleghi le garanzie Corpi Veicoli Terrestri, dal furto ai danni da grandine.'
];
const buttons = document.querySelectorAll('.vehicles button');
const detail = document.querySelector('#detail');
buttons.forEach((button, i) => {
  button.setAttribute('aria-controls', 'detail');
  button.setAttribute('aria-expanded', 'false');
  button.onclick = () => {
    const open = button.getAttribute('aria-expanded') === 'false';
    buttons.forEach(b => b.setAttribute('aria-expanded', String(open && b === button)));
    detail.hidden = !open;
    detail.textContent = open ? examples[i] : '';
  };
});

const filters = document.querySelector('#tariffe .filters');
const vehicle = filters.querySelector('#vehicle');
const access = filters.querySelector('#access');
const box = filters.querySelector('#box');
const rates = document.querySelectorAll('#tariffe tbody tr');

function filterRates() {
  let count = 0;
  const column = Number(vehicle.value);
  for (const row of rates) {
    const offer = row.cells[column];
    row.hidden = (column > 0 && (offer.classList.contains('no') || offer.textContent === 'Da verificare'))
      || (access.value !== '' && row.cells[5].textContent !== access.value)
      || (box.checked && row.cells[4].classList.contains('no'));
    if (!row.hidden) count++;
  }
  filters.querySelector('output').textContent = count === 0 ? 'Nessuna compagnia con questi filtri'
    : count === 1 ? '1 compagnia' : count + ' compagnie';
}

filters.addEventListener('change', filterRates);
filters.hidden = false;
filterRates();
