/* Deslizar suave só depois de a página carregar (ver estilo.css) */
(() => {
  const ligar = () => requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('rolar-suave')));
  if (document.readyState === 'complete') ligar(); else window.addEventListener('load', ligar, { once: true });
})();

/* Menu do telemóvel */
(() => {
  const cab = document.querySelector('.cabecalho');
  const botao = cab && cab.querySelector('.menu-botao');
  if (!botao) return;
  const fechar = () => { cab.classList.remove('menu-aberto'); botao.setAttribute('aria-expanded', 'false'); };
  botao.addEventListener('click', () => {
    const aberto = cab.classList.toggle('menu-aberto');
    botao.setAttribute('aria-expanded', String(aberto));
  });
  cab.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', fechar));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
})();
