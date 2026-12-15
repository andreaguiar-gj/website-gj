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

/* Missas do Parto: contagem, "hoje" e "já foi" a partir do programa. */
(() => {
  const agora = new Date();
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const hoje = iso(agora);

  const fonte = document.getElementById('dados-parto');
  if (!fonte) return;
  const dados = JSON.parse(fonte.textContent);
  const datas = dados.dias.map((d) => d.data);
  const nossa = dados.nossa;
  const primeiro = datas[0], ultimo = datas[datas.length - 1];
  const entre = (a, b) => Math.round((Date.parse(b + 'T12:00:00') - Date.parse(a + 'T12:00:00')) / 864e5);

  let texto = '';
  if (nossa) {
    // A contagem aponta para a Missa do Parto que o grupo canta.
    if (hoje < nossa) {
      const n = entre(hoje, nossa);
      texto = n === 1 ? 'A nossa Missa do Parto é amanhã! 🙌' : `Faltam ${n} dias para a nossa Missa do Parto`;
    } else if (hoje === nossa) {
      texto = 'É hoje! Vem cantar connosco 🎶';
    } else {
      texto = 'Obrigado a quem esteve connosco! Até para o ano 👋';
    }
  } else {
    const i = datas.indexOf(hoje);
    if (hoje < primeiro) {
      const n = entre(hoje, primeiro);
      texto = n === 1 ? 'A primeira Missa do Parto é amanhã! 🙌' : `Faltam ${n} dias para a primeira Missa do Parto`;
    } else if (i >= 0) {
      texto = `Hoje é a ${i + 1}.ª de ${datas.length} Missas do Parto 🎶`;
    } else if (hoje > ultimo) {
      texto = 'As Missas do Parto deste ano já acabaram. Até para o ano! 👋';
    }
  }
  document.querySelectorAll('[data-parto-contagem]').forEach((n) => { if (texto) n.textContent = texto; });

  document.querySelectorAll('[data-data]').forEach((n) => {
    const d = n.dataset.data;
    n.classList.toggle('feito', d < hoje);
    n.classList.toggle('hoje', d === hoje);
    const etiqueta = n.querySelector('.dia-etiqueta');
    if (etiqueta) etiqueta.textContent = d === hoje ? 'Hoje' : d < hoje ? 'Já foi' : '';
  });
})();
