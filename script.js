// Menú hamburguesa
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  burger.setAttribute('aria-expanded', abierto);
});

menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('abierto');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Formulario de contacto
const form = document.getElementById('form');
const aviso = document.getElementById('aviso');
const campos = [
  document.getElementById('nombre'),
  document.getElementById('email'),
  document.getElementById('mensaje')
];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valido = true;

  campos.forEach(campo => {
    const vacio = campo.value.trim() === '';
    campo.classList.toggle('error', vacio);
    if (vacio) valido = false;
  });

  const email = campos[1];
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() !== '' && !formatoEmail.test(email.value)) {
    email.classList.add('error');
    valido = false;
  }

  if (!valido) {
    aviso.className = 'mal';
    aviso.textContent = 'Revisá los campos marcados en rojo.';
    return;
  }

  aviso.className = 'ok';
  aviso.textContent = 'Mensaje enviado. ¡Gracias por escribirme!';
  form.reset();
});

