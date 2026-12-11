// Menú mòbil
const menu = document.getElementById('menu');
document.getElementById('burger').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Carrusel de projectes
const track = document.getElementById('track');
const total = track.children.length;
const dotsBox = document.getElementById('dots');
let actual = 0;

for (let i = 0; i < total; i++) {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Projecte ' + (i + 1));
  d.addEventListener('click', () => anar(i));
  dotsBox.appendChild(d);
}

function anar(n) {
  actual = (n + total) % total;
  track.style.transform = 'translateX(-' + actual * 100 + '%)';
  [...dotsBox.children].forEach((d, i) => d.classList.toggle('on', i === actual));
}
document.getElementById('next').addEventListener('click', () => anar(actual + 1));
document.getElementById('prev').addEventListener('click', () => anar(actual - 1));
anar(0);

// Validació del formulari
const form = document.getElementById('form');
const ok = document.getElementById('ok');

function error(camp, text) {
  camp.classList.toggle('bad', !!text);
  camp.parentElement.querySelector('.err').textContent = text;
  return !text;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  ok.hidden = true;
  const nom = form.nom, correu = form.correu, assumpte = form.assumpte, missatge = form.missatge;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;
  valid = error(nom, nom.value.trim() ? '' : 'Aquest camp és obligatori') && valid;
  if (!correu.value.trim()) valid = error(correu, 'Aquest camp és obligatori') && valid;
  else valid = error(correu, re.test(correu.value.trim()) ? '' : 'Introdueix un correu electrònic vàlid') && valid;
  valid = error(assumpte, assumpte.value.trim() ? '' : 'Aquest camp és obligatori') && valid;
  valid = error(missatge, missatge.value.trim() ? '' : 'Aquest camp és obligatori') && valid;
  if (valid) { ok.hidden = false; form.reset(); }
});
