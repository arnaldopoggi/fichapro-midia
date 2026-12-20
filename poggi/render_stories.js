// Gera os stories "Dado do dia" da Poggi Consultoria (1080x1920, JPEG).
// Uso: node render_stories.js   (precisa do Playwright com Chromium)
const { chromium } = require('playwright');
const path = require('path');
const S = [
  { arq: '2026-12-20_juro-real', tema: 'Juros', titulo: 'Juro real no Brasil', numero: '8,42%', unidade: 'ao ano',
    barras: [['Selic', 13.65, '13,65%'], ['IPCA em 12 meses', 4.82, '4,82%']],
    leitura: 'A Selic está quase 9 pontos acima da inflação. Dívida de capital de giro custa bem mais do que os preços sobem.',
    acao: 'Reveja o custo e o prazo de cada dívida da empresa.',
    fonte: 'Banco Central (SGS): Selic de dez/2026 e IPCA até nov/2026' },
  { arq: '2026-12-21_inflacao-12m', tema: 'Inflação', titulo: 'Inflação acumulada em 12 meses', numero: '6,26%', unidade: 'IGP-M até nov/2026',
    barras: [['IGP-M', 6.26, '6,26%'], ['IPCA', 4.82, '4,82%']],
    leitura: 'O IGP-M, usado em muitos contratos de aluguel, voltou a rodar acima do IPCA.',
    acao: 'Confira qual índice corrige o seu aluguel e os seus contratos.',
    fonte: 'Banco Central (SGS): IPCA e IGP-M até nov/2026' },
  { arq: '2026-12-22_inadimplencia', tema: 'Crédito', titulo: 'Inadimplência das empresas', numero: '3,32%', unidade: 'da carteira de crédito',
    barras: [['Famílias', 6.13, '6,13%'], ['Empresas', 3.32, '3,32%'], ['Empresas, um ano antes', 2.82, '2,82%']],
    leitura: 'Em 12 meses, a inadimplência das empresas subiu meio ponto percentual.',
    acao: 'Acompanhe de perto o contas a receber e o prazo médio de recebimento.',
    fonte: 'Banco Central (SGS): out/2026' },
  { arq: '2026-12-23_juros-credito', tema: 'Crédito', titulo: 'Juro médio do crédito a empresas', numero: '21,29%', unidade: 'ao ano',
    barras: [['Famílias', 38.40, '38,40%'], ['Empresas', 21.29, '21,29%'], ['Selic', 13.65, '13,65%']],
    leitura: 'O crédito para empresas custa, em média, quase 8 pontos acima da Selic.',
    acao: 'Compare a taxa que a sua empresa paga com a média do mercado.',
    fonte: 'Banco Central (SGS): juros de out/2026 e Selic de dez/2026' },
  { arq: '2026-12-24_focus-2027', tema: 'Expectativas', titulo: 'O que o mercado espera para 2027', numero: '13,00%', unidade: 'Selic no fim de 2027',
    barras: [['Selic', 13.0, '13,00%'], ['IPCA', 5.32, '5,32%'], ['PIB', 0.70, '0,70%']],
    leitura: 'Juro ainda alto, inflação acima de 5% e crescimento fraco. O dólar esperado é de R$ 5,50.',
    acao: 'Use essas premissas no orçamento e no fluxo de caixa de 2027.',
    fonte: 'Banco Central, Boletim Focus: medianas de dez/2026' },
  { arq: '2026-12-25_empresas-jp', tema: 'Empresas', titulo: 'Empresas abertas em João Pessoa em 2026', numero: '28.497', unidade: 'de janeiro a novembro',
    barras: [['MEI', 17572, '17.572'], ['Encerradas, com MEI', 15397, '15.397'], ['Abertas sem MEI', 10925, '10.925']],
    leitura: 'Seis em cada dez aberturas são de MEI. Fora do MEI, foram 10.925 novas empresas.',
    acao: 'Ao medir a concorrência, separe o MEI das demais empresas.',
    fonte: 'Dados abertos de CNPJ da Receita Federal, compilados pelo Atlas TeiaCNPJ' },
  { arq: '2026-12-26_turismo', tema: 'Turismo', titulo: 'Gasto de brasileiros no exterior', numero: 'US$ 25,3 bi', unidade: 'em 12 meses, até nov/2026',
    barras: [['Brasileiros no exterior', 25.3, 'US$ 25,3 bi'], ['Estrangeiros no Brasil', 11.2, 'US$ 11,2 bi']],
    leitura: 'O gasto lá fora cresceu 15,9% em um ano e é mais que o dobro do que os estrangeiros deixam aqui.',
    acao: 'Quem vende viagem ou importa serviço precisa acompanhar o dólar de perto.',
    fonte: 'Banco Central, balanço de pagamentos (SGS 22741 e 22742)' },
  { arq: '2026-12-27_bairros-jp', tema: 'Mercado local', titulo: 'Os bairros mais populosos de João Pessoa', numero: '70.903', unidade: 'moradores em Mangabeira',
    barras: [['Mangabeira', 70903, '70.903'], ['Gramame', 64890, '64.890'], ['Cristo Redentor', 38115, '38.115'], ['Manaíra', 26464, '26.464'], ['Oitizeiro', 25818, '25.818']],
    leitura: 'Mangabeira e Gramame, juntos, concentram 16% dos moradores da cidade.',
    acao: 'Antes de abrir um ponto, olhe quanta gente mora em volta.',
    fonte: 'IBGE, Censo 2022 (SIDRA, tabela 9923)' },
];
const html = (s, i) => {
  const max = Math.max(...s.barras.map((b) => b[1]));
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
:root{--k:1}
body{width:1080px;height:1920px;background:#1F2266;color:#fff;font-family:Georgia,'Times New Roman',serif;position:relative;overflow:hidden}
.faixa{position:absolute;left:0;top:0;width:18px;height:100%;background:#C9A648}
.c{position:absolute;left:96px;right:84px;top:230px;bottom:250px;display:flex;flex-direction:column}
.marca{font:600 30px/1 Arial,Helvetica,sans-serif;letter-spacing:.2em;color:#C9A648;text-transform:uppercase}
.kicker{margin-top:calc(70px*var(--k));font:600 34px/1 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#cfd1ee}
.kicker b{color:#C9A648}
h1{margin-top:calc(26px*var(--k));font-weight:400;font-size:calc(70px*var(--k));line-height:1.12}
.num{margin-top:calc(54px*var(--k));font-size:calc(${s.numero.length > 8 ? 150 : 210}px*var(--k));line-height:1;color:#C9A648;letter-spacing:-.01em;white-space:nowrap}
.uni{margin-top:14px;font:400 40px/1.2 Arial,Helvetica,sans-serif;color:#e6e7f5}
.barras{margin-top:calc(64px*var(--k));display:grid;gap:calc(26px*var(--k))}
.b .r{display:flex;justify-content:space-between;font:400 34px/1.2 Arial,Helvetica,sans-serif;color:#e6e7f5}
.b .r span:last-child{font-weight:700;color:#fff}
.b .t{margin-top:10px;height:22px;background:rgba(255,255,255,.12);border-radius:11px}
.b .t i{display:block;height:100%;border-radius:11px;background:#C9A648}
.b:nth-child(n+2) .t i{background:#8d90d6}
.leitura{margin-top:calc(64px*var(--k));font-size:calc(46px*var(--k));line-height:1.3}
.acao{margin-top:calc(34px*var(--k));margin-bottom:24px;padding:calc(28px*var(--k)) 32px;border-left:6px solid #C9A648;background:rgba(255,255,255,.07);font:400 38px/1.3 Arial,Helvetica,sans-serif}
.acao b{display:block;font-size:26px;letter-spacing:.14em;color:#C9A648;margin-bottom:8px}
.pe{margin-top:auto;font:400 27px/1.4 Arial,Helvetica,sans-serif;color:#b9bbe0}
.pe b{color:#fff;font-weight:600}
</style></head><body><div class="faixa"></div><div class="c">
<div class="marca">Poggi Consultoria &amp; Negócios</div>
<div class="kicker">Dado do dia · <b>${s.tema}</b></div>
<h1>${s.titulo}</h1>
<div class="num">${s.numero}</div><div class="uni">${s.unidade}</div>
<div class="barras">${s.barras.map((b) => `<div class="b"><div class="r"><span>${b[0]}</span><span>${b[2]}</span></div><div class="t"><i style="width:${Math.max(3, (b[1] / max) * 100)}%"></i></div></div>`).join('')}</div>
<p class="leitura">${s.leitura}</p>
<div class="acao"><b>NA PRÁTICA</b>${s.acao}</div>
<div class="pe">Fonte: ${s.fonte}.<br><b>Dados compilados pela Poggi Consultoria</b> · @poggiconsultoria</div>
</div></body></html>`;
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (let i = 0; i < S.length; i++) {
    await p.setContent(html(S[i], i));
    // encolhe espaçamentos e letras até caber na área segura do story
    let k = 1, sobra = 1;
    while (k > 0.6) {
      sobra = await p.evaluate((k) => { document.documentElement.style.setProperty('--k', k); const c = document.querySelector('.c'); return c.scrollHeight - c.clientHeight; }, k);
      if (sobra <= 0) break;
      k -= 0.04;
    }
    if (sobra > 0) console.log('ESTOUROU', S[i].arq, sobra);
    await p.screenshot({ path: path.join(__dirname, 'stories', S[i].arq + '.jpg'), type: 'jpeg', quality: 92 });
    console.log('ok', S[i].arq, 'k=' + k.toFixed(2));
  }
  await b.close();
})();
