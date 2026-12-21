// Gera os stories de dados da Poggi Consultoria (1080x1920, JPEG).
// Uso: node render_stories.js   (precisa do Playwright com Chromium)
// Os números vêm de dados-2026-12-20.json, a cópia dos dados do painel macro lida nessa data.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const D = JSON.parse(fs.readFileSync(path.join(__dirname, 'dados-2026-12-20.json'), 'utf8'));
const fonte = (arq) => fs.readFileSync(path.join(__dirname, 'fontes', arq)).toString('base64');
const d3src = fs.readFileSync(path.join(__dirname, 'lib', 'd3.min.js'), 'utf8');

// ---------- contas ----------
const acum12 = (serie) => serie.map((o, i) => {
  if (i < 11) return null;
  let f = 1;
  for (let j = i - 11; j <= i; j++) f *= 1 + serie[j].v / 100;
  return { m: o.m, v: (f - 1) * 100 };
}).filter(Boolean);
const soma12 = (serie) => serie.map((o, i) => (i < 11 ? null : { m: o.m, v: serie.slice(i - 11, i + 1).reduce((t, x) => t + x.v, 0) / 1000 })).filter(Boolean);
const desde = (serie, m) => serie.filter((o) => o.m >= m);
const E = D.empresas_jp;

const AZUL = '#1F2266', OURO = '#B8912F', CINZA = '#8b8fa8';
const S = [
  { arq: '2026-12-20_juro-real', data: '20 de dezembro de 2026',
    titulo: 'A Selic segue quase 9 pontos acima da inflação',
    apoio: 'Descontada a inflação, o juro real está em 8,42% ao ano. Dívida de capital de giro pesa bem mais do que os preços sobem.',
    grafico: { tipo: 'linhas', dec: 2, suf: '%', series: [
      { nome: 'Selic', cor: AZUL, pts: desde(D.sgs.selic, '2021-01') },
      { nome: 'IPCA em 12 meses', cor: OURO, pts: desde(D.sgs.ipca_12m, '2021-01') }] },
    pratica: 'Reveja o custo e o prazo de cada dívida da empresa.',
    fonte: 'Banco Central. Selic até dez/2026 e IPCA até nov/2026.' },
  { arq: '2026-12-21_inflacao-12m', data: '21 de dezembro de 2026',
    titulo: 'O IGP-M voltou a subir mais que o IPCA',
    apoio: 'Em 12 meses até novembro, o IGP-M acumula 6,26% e o IPCA, 4,82%. Muitos aluguéis ainda são corrigidos pelo IGP-M.',
    grafico: { tipo: 'linhas', dec: 2, suf: '%', zero: true, series: [
      { nome: 'IGP-M em 12 meses', cor: OURO, pts: desde(acum12(D.sgs.igpm_mes), '2022-01') },
      { nome: 'IPCA em 12 meses', cor: AZUL, pts: desde(acum12(D.sgs.ipca_mes), '2022-01') }] },
    pratica: 'Confira qual índice corrige o seu aluguel e os seus contratos.',
    fonte: 'Banco Central. IPCA e IGP-M até nov/2026.' },
  { arq: '2026-12-22_inadimplencia', data: '22 de dezembro de 2026',
    titulo: 'A inadimplência das empresas chegou a 3,32%',
    apoio: 'Há um ano era 2,82%. Entre as famílias, o atraso já passa de 6% da carteira de crédito.',
    grafico: { tipo: 'linhas', dec: 2, suf: '%', series: [
      { nome: 'Famílias', cor: OURO, pts: desde(D.sgs.inad_pf, '2021-01') },
      { nome: 'Empresas', cor: AZUL, pts: desde(D.sgs.inad_pj, '2021-01') }] },
    pratica: 'Acompanhe de perto o contas a receber e o prazo médio de recebimento.',
    fonte: 'Banco Central. Inadimplência da carteira de crédito até out/2026.' },
  { arq: '2026-12-23_juros-credito', data: '23 de dezembro de 2026',
    titulo: 'Crédito para empresas custa 21,29% ao ano',
    apoio: 'É a taxa média do mercado, quase 8 pontos acima da Selic. Para as famílias, a média é de 38,40%.',
    grafico: { tipo: 'linhas', dec: 2, suf: '%', series: [
      { nome: 'Juro médio, empresas', cor: AZUL, pts: desde(D.sgs.juros_pj, '2021-01') },
      { nome: 'Selic', cor: OURO, pts: desde(D.sgs.selic, '2021-01') }] },
    pratica: 'Compare a taxa que a sua empresa paga com a média do mercado.',
    fonte: 'Banco Central. Juros até out/2026 e Selic até dez/2026.' },
  { arq: '2026-12-24_focus-2027', data: '24 de dezembro de 2026',
    titulo: 'Para 2027, o mercado espera juro alto e pouco crescimento',
    apoio: 'Medianas do Boletim Focus de dezembro, a pesquisa do Banco Central com bancos e consultorias.',
    grafico: { tipo: 'tabela', colunas: ['2026', '2027'], linhas: [
      ['Selic no fim do ano', '13,75%', '13,00%'], ['Inflação (IPCA)', '5,20%', '5,32%'],
      ['Crescimento do PIB', '1,70%', '0,70%'], ['Dólar no fim do ano', 'R$ 5,60', 'R$ 5,50']] },
    pratica: 'Use essas premissas no orçamento e no fluxo de caixa de 2027.',
    fonte: 'Banco Central, Boletim Focus de dez/2026. Selic de 2026: meta em vigor.' },
  { arq: '2026-12-25_empresas-jp', data: '25 de dezembro de 2026',
    titulo: 'Em João Pessoa, seis em cada dez empresas novas são MEI',
    apoio: 'De janeiro a novembro de 2026 foram 17.572 MEI e 10.925 empresas de outros portes. No mesmo período, 15.397 fecharam.',
    grafico: { tipo: 'linhas', dec: 0, suf: '', meses: true, zero: true, series: [
      { nome: 'MEI abertos', cor: OURO, pts: E.map((r) => ({ m: r.mes, v: r.mei })) },
      { nome: 'Encerradas', cor: CINZA, pts: E.map((r) => ({ m: r.mes, v: r.encerradas })) },
      { nome: 'Abertas, sem MEI', cor: AZUL, pts: E.map((r) => ({ m: r.mes, v: r.abertas - r.mei })) }] },
    pratica: 'Ao medir a concorrência, separe o MEI das demais empresas.',
    fonte: 'Dados abertos de CNPJ da Receita Federal, reunidos pelo Atlas TeiaCNPJ, por mês.' },
  { arq: '2026-12-26_turismo', data: '26 de dezembro de 2026',
    titulo: 'Brasileiros gastam lá fora o dobro do que estrangeiros gastam aqui',
    apoio: 'Em 12 meses até novembro foram US$ 25,3 bilhões em viagens ao exterior, alta de 15,9%. Estrangeiros deixaram US$ 11,2 bilhões no Brasil.',
    grafico: { tipo: 'linhas', dec: 1, pre: 'US$ ', suf: ' bi', zero: true, series: [
      { nome: 'Brasileiros no exterior', cor: AZUL, pts: desde(soma12(D.viagens.despesa), '2022-01') },
      { nome: 'Estrangeiros no Brasil', cor: OURO, pts: desde(soma12(D.viagens.receita), '2022-01') }] },
    pratica: 'Quem vende viagem ou importa serviço precisa acompanhar o dólar.',
    fonte: 'Banco Central, balanço de pagamentos. Soma de 12 meses, em US$ bilhões.' },
  { arq: '2026-12-27_bairros-jp', data: '27 de dezembro de 2026',
    titulo: 'Mangabeira e Gramame têm 16% dos moradores de João Pessoa',
    apoio: 'São 135,8 mil pessoas nos dois bairros, segundo o Censo 2022.',
    grafico: { tipo: 'barras', linhas: [['Mangabeira', 70903], ['Gramame', 64890], ['Cristo Redentor', 38115], ['Manaíra', 26464],
      ['Oitizeiro', 25818], ['Jardim Cidade Universitária', 25582]] },
    pratica: 'Antes de abrir um ponto, olhe quanta gente mora em volta.',
    fonte: 'IBGE, Censo 2022. Moradores por bairro.' },
];

const html = (s) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Caslon;src:url(data:font/woff2;base64,${fonte('libre-caslon-display-latin-400-normal.woff2')})}
@font-face{font-family:CaslonIt;src:url(data:font/woff2;base64,${fonte('libre-caslon-text-latin-400-italic.woff2')})}
@font-face{font-family:Archivo;font-weight:400;src:url(data:font/woff2;base64,${fonte('archivo-latin-400-normal.woff2')})}
@font-face{font-family:Archivo;font-weight:500;src:url(data:font/woff2;base64,${fonte('archivo-latin-500-normal.woff2')})}
@font-face{font-family:Archivo;font-weight:600;src:url(data:font/woff2;base64,${fonte('archivo-latin-600-normal.woff2')})}
@font-face{font-family:Archivo;font-weight:700;src:url(data:font/woff2;base64,${fonte('archivo-latin-700-normal.woff2')})}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1920px;background:#fff;color:${AZUL};font-family:Archivo,sans-serif;position:relative;overflow:hidden}
.conteudo{position:absolute;left:84px;right:84px;top:236px;bottom:440px;display:flex;flex-direction:column}
.data{font-weight:500;font-size:29px;color:#5a5d86;padding-top:22px;border-top:5px solid ${OURO};align-self:flex-start;padding-right:40px}
h1{margin-top:26px;font-family:Caslon,serif;font-weight:400;font-size:82px;line-height:1.06;letter-spacing:-.012em;text-wrap:balance}
.apoio{margin-top:26px;font-size:35px;line-height:1.36;color:#33365f;max-width:880px}
.grafico{flex:1;min-height:0;margin-top:34px;position:relative}
.grafico svg{display:block;width:100%;height:100%;overflow:visible}
.grafico text{font-family:Archivo,sans-serif}
.pratica{margin-top:26px;font-family:CaslonIt,serif;font-size:39px;line-height:1.3;color:${AZUL}}
table{width:100%;border-collapse:collapse;margin-top:10px}
th{font-weight:500;font-size:30px;color:#5a5d86;text-align:right;padding:0 0 16px;border-bottom:3px solid ${AZUL}}
td{padding:30px 0;border-bottom:1.5px solid #d6d8e6;font-size:38px}
td.n{text-align:right;font-family:Caslon,serif;font-size:62px;color:#7b7ea3;font-variant-numeric:tabular-nums;white-space:nowrap}
td.n.novo{color:${AZUL};font-size:80px;padding-left:40px}
.rank{display:grid;gap:24px;margin-top:10px}
.rank .l{display:grid;grid-template-columns:1fr auto;align-items:baseline;font-size:36px}
.rank .l b{font-family:Caslon,serif;font-weight:400;font-size:46px;font-variant-numeric:tabular-nums}
.rank .t{height:16px;margin-top:8px;background:#eceef6}
.rank .t i{display:block;height:100%;background:${AZUL}}
.rank div:nth-child(-n+2) .t i{background:${OURO}}
.pe{position:absolute;left:0;right:0;bottom:0;height:408px;background:${AZUL};color:#fff;padding:44px 84px 0}
.pe .marca{font-family:Caslon,serif;font-size:45px;letter-spacing:.005em}
.pe .fonte{margin-top:14px;font-size:25px;line-height:1.4;color:#c3c5e6;max-width:900px}
.pe .fonte b{font-weight:500;color:#fff}
</style></head><body>
<div class="conteudo">
<div class="data">${s.data}</div>
<h1>${s.titulo}</h1>
<p class="apoio">${s.apoio}</p>
<div class="grafico" id="g"></div>
<p class="pratica">Na prática: ${s.pratica.charAt(0).toLowerCase() + s.pratica.slice(1)}</p>
</div>
<div class="pe"><div class="marca">Poggi Consultoria &amp; Negócios</div>
<div class="fonte">Fonte: ${s.fonte} <b>Dados compilados pela Poggi Consultoria.</b></div></div>
<script>${d3src}</script>
<script>
const G = ${JSON.stringify(s.grafico)};
const el = document.getElementById('g');
const n = (v, d) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
function desenha() {
if (G.tipo === 'tabela') {
  el.innerHTML = '<table><thead><tr><th></th>' + G.colunas.map((c) => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' +
    G.linhas.map((l) => '<tr><td>' + l[0] + '</td><td class="n">' + l[1] + '</td><td class="n novo">' + l[2] + '</td></tr>').join('') + '</tbody></table>';
  return;
}
if (G.tipo === 'barras') {
  const max = Math.max(...G.linhas.map((l) => l[1]));
  el.innerHTML = '<div class="rank">' + G.linhas.map((l) => '<div><div class="l"><span>' + l[0] + '</span><b>' + n(l[1], 0) + '</b></div><div class="t"><i style="width:' + (l[1] / max * 100) + '%"></i></div></div>').join('') + '</div>';
  return;
}
const W = el.clientWidth, H = el.clientHeight, m = { t: 20, r: 236, b: 46, l: G.pre ? 124 : 76 };
const svg = d3.select(el).append('svg').attr('viewBox', '0 0 ' + W + ' ' + H);
const meses = Array.from(new Set(G.series.flatMap((s) => s.pts.map((p) => p.m)))).sort();
const idx = new Map(meses.map((mm, i) => [mm, i]));
const todos = G.series.flatMap((s) => s.pts.map((p) => p.v));
let lo = d3.min(todos), hi = d3.max(todos);
if (G.zero || lo < (hi - lo) * 0.6) lo = Math.min(0, lo);
const y = d3.scaleLinear().domain([lo, hi + (hi - lo) * 0.08]).nice(4).range([H - m.b, m.t]);
const x = d3.scaleLinear().domain([0, meses.length - 1]).range([m.l, W - m.r]);
const tk = y.ticks(4);
svg.append('g').selectAll('line').data(tk).join('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y).attr('y2', y)
  .attr('stroke', (t) => (t === 0 ? '#1F2266' : '#d6d8e6')).attr('stroke-width', (t) => (t === 0 ? 2 : 1.5));
svg.append('g').selectAll('text').data(tk).join('text').attr('x', m.l - 12).attr('y', (t) => y(t) + 9).attr('text-anchor', 'end').attr('font-size', 25).attr('fill', '#7b7ea3')
  .text((t, i) => (i === tk.length - 1 ? (G.pre || '') : '') + n(t, 0) + (i === tk.length - 1 ? (G.suf || '') : ''));
const marcas = meses.map((mm, i) => ({ mm, i })).filter((o) => (G.meses ? ['01', '07'].includes(o.mm.slice(5)) : o.mm.slice(5) === '01'));
svg.append('g').selectAll('text').data(marcas).join('text').attr('x', (o) => x(o.i)).attr('y', H - 6).attr('font-size', 26).attr('fill', '#7b7ea3')
  .attr('text-anchor', (o) => (o.i === 0 ? 'start' : 'middle')).text((o) => (G.meses ? MES[+o.mm.slice(5) - 1] + '/' + o.mm.slice(2, 4) : o.mm.slice(0, 4)));
svg.append('g').selectAll('line').data(marcas).join('line').attr('x1', (o) => x(o.i)).attr('x2', (o) => x(o.i)).attr('y1', H - m.b).attr('y2', H - m.b + 8).attr('stroke', '#b9bbd0').attr('stroke-width', 1.5);
const fins = G.series.map((s) => {
  svg.append('path').attr('d', d3.line().x((p) => x(idx.get(p.m))).y((p) => y(p.v))(s.pts)).attr('fill', 'none').attr('stroke', s.cor).attr('stroke-width', 5).attr('stroke-linejoin', 'round').attr('stroke-linecap', 'round');
  const f = s.pts[s.pts.length - 1];
  svg.append('circle').attr('cx', x(idx.get(f.m))).attr('cy', y(f.v)).attr('r', 9).attr('fill', s.cor).attr('stroke', '#fff').attr('stroke-width', 3);
  return { s, px: x(idx.get(f.m)), py: y(f.v), v: f.v };
}).sort((a, b) => a.py - b.py);
// rótulos no fim de cada linha, afastados para não encostar
const alt = 104;
fins.forEach((f, i) => { f.ly = f.py; if (i > 0 && f.ly < fins[i - 1].ly + alt) f.ly = fins[i - 1].ly + alt; });
const estouro = fins[fins.length - 1].ly + 40 - (H - m.b);
if (estouro > 0) fins.forEach((f) => { f.ly -= estouro; });
fins.forEach((f) => {
  const gx = W - m.r + 26;
  svg.append('text').attr('x', gx).attr('y', f.ly + 6).attr('font-size', 52).style('font-family', 'Caslon, serif').attr('fill', f.s.cor).text((G.pre || '') + n(f.v, G.dec) + (G.suf || ''));
  svg.append('text').attr('x', gx).attr('y', f.ly + 40).attr('font-size', 24).attr('font-weight', 500).attr('fill', '#5a5d86').text(f.s.nome);
});
}
document.fonts.ready.then(() => { desenha(); document.body.dataset.ok = '1'; });
</script></body></html>`;

(async () => {
  const b = await chromium.launch();
  for (const s of S) {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    p.on('pageerror', (e) => console.log('ERRO', e.message));
    await p.setContent(html(s));
    await p.waitForFunction(() => document.body.dataset.ok === '1');
    const info = await p.evaluate(() => { const c = document.querySelector('.conteudo'), g = document.getElementById('g'); return { sobra: c.scrollHeight - c.clientHeight, g: g.clientHeight, conteudo: g.scrollHeight }; });
    await p.screenshot({ path: path.join(__dirname, 'stories', s.arq + '.jpg'), type: 'jpeg', quality: 93 });
    console.log(info.sobra > 0 || info.conteudo > info.g + 2 ? 'ESTOUROU' : 'ok', s.arq, JSON.stringify(info));
    await p.close();
  }
  await b.close();
})();
