const header = document.querySelector('.site-header');
const hero = document.querySelector('.hero, .projetos-hero, .trabalhos-hero, .sessao-hero, .bate-poeira-hero');

function updateHeaderVisibility() {
  if (!header || !hero) return;

  const heroHeight = hero.offsetHeight;
  header.classList.toggle('is-visible', window.scrollY > heroHeight * 0.45);
}

window.addEventListener('scroll', updateHeaderVisibility, { passive: true });
window.addEventListener('resize', updateHeaderVisibility);
updateHeaderVisibility();

const formularioContato = document.querySelector('#form-contato');

if (formularioContato) {
  formularioContato.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!formularioContato.checkValidity()) {
      formularioContato.reportValidity();
      return;
    }

    const dados = new FormData(formularioContato);
    const nome = dados.get('nome').trim();
    const email = dados.get('email').trim();
    const mensagem = dados.get('mensagem').trim();
    const texto = `Olá Pedro! Meu nome é ${nome} (${email}). ${mensagem}`;
    const urlWhatsApp = `https://wa.me/5511989725355?text=${encodeURIComponent(texto)}`;

    window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
  });
}
