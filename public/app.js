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
const dialog = document.querySelector('dialog');
document.querySelectorAll('.access').forEach(button => {
  button.onclick = () => {
    toggleMenu(false);
    dialog.showModal();
  };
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
