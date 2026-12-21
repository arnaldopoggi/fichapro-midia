// Gera a sequência de stories com as ideias do livro "Gestão Financeira na Média Empresa".
// Uso: node render_livro.js   (precisa do Playwright com Chromium)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const fonte = (arq) => fs.readFileSync(path.join(__dirname, 'fontes', arq)).toString('base64');
const AZUL = '#1F2266', OURO = '#B8912F';
// 'node render_livro.js feed' gera a versão 4:5 (1080x1350) para carrossel no feed.
const FEED = process.argv[2] === 'feed';
const ALT = FEED ? 1350 : 1920, PASTA = FEED ? 'feed-livro' : 'stories-livro';

const Q = [
  { tipo: 'capa',
    titulo: 'Se a gente vendeu mais que nunca, por que não sobrou dinheiro?',
    apoio: 'É a pergunta que abre o livro <i>Gestão Financeira na Média Empresa</i>, de Arnaldo Poggi. ' + (FEED ? 'Arraste para ver cinco ideias dele.' : 'Nas próximas telas, cinco ideias dele.') },
  { titulo: 'A resposta quase nunca está nas vendas',
    apoio: 'Está no capital que a operação exige para existir, no calendário em que o dinheiro entra e sai, no preço que não cobre o prazo concedido e no estoque que dorme no armazém.',
    fecho: 'São coisas mensuráveis e corrigíveis sem capital novo.' },
  { titulo: 'Um fluxo de caixa de verdade responde a três perguntas',
    lista: ['Tenho recursos para honrar os compromissos das próximas treze semanas?', 'Se não tenho, em que semana falta, e quanto falta?', 'Qual decisão tomada hoje muda esse resultado?'],
    fecho: 'Se a planilha não responde às três, ela é registro, não gestão de caixa.' },
  { titulo: 'Receber 14 dias mais cedo libera R$ 3,5 milhões',
    de: '62 dias', para: '48 dias', rotulo: 'prazo médio de recebimento',
    apoio: 'É a conta do caso do livro, uma distribuidora que fatura R$ 90 milhões. E sem apertar o cliente: emitir a nota no dia da entrega, corrigir o cadastro do boleto e cobrar no primeiro dia.',
    fecho: 'A 1,8% ao mês, são cerca de R$ 756 mil de juros a menos por ano.' },
  { titulo: 'Dar prazo é dar desconto sem chamar de desconto',
    de: '17,4%', para: '13,8%', rotulo: 'margem de contribuição, antes e depois do custo do prazo',
    apoio: 'Sessenta dias a 1,8% ao mês custam 3,6 pontos do preço. Esse custo some no resultado financeiro, longe da venda que o gerou.',
    fecho: 'Quem concede prazo para fechar negócio está baixando o preço.' },
  { titulo: 'Quatro vazamentos que não aparecem em relatório nenhum',
    lista: ['Tributário: crédito que a empresa tem e não aproveita.', 'Financeiro: prazo não cobrado no preço e linha bancária cara.', 'Estoque: item parado que continua valendo no balanço.', 'Inadimplência: o cliente que paga, mas trinta dias depois.'],
    fecho: 'Somados, costumam levar entre meio e um lucro líquido anual inteiro.' },
  { tipo: 'capa', ultimo: true,
    titulo: 'Gestão financeira não é um problema de recursos. É um problema de atenção às coisas certas.',
    apoio: 'O livro tem 20 capítulos, um plano de 90 dias e uma planilha com 19 abas para aplicar com os números da sua empresa.',
    chamada: 'Gestão Financeira na Média Empresa está no link da bio.' },
];

const html = (q, i) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face{font-family:Caslon;src:url(data:font/woff2;base64,${fonte('libre-caslon-display-latin-400-normal.woff2')})}
@font-face{font-family:CaslonIt;src:url(data:font/woff2;base64,${fonte('libre-caslon-text-latin-400-italic.woff2')})}
@font-face{font-family:Archivo;font-weight:400;src:url(data:font/woff2;base64,${fonte('archivo-latin-400-normal.woff2')})}
@font-face{font-family:Archivo;font-weight:500;src:url(data:font/woff2;base64,${fonte('archivo-latin-500-normal.woff2')})}
@font-face{font-family:Archivo;font-weight:600;src:url(data:font/woff2;base64,${fonte('archivo-latin-600-normal.woff2')})}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1920px;font-family:Archivo,sans-serif;position:relative;overflow:hidden;background:#fff;color:${AZUL}}
body.capa{background:${AZUL};color:#fff}
.conteudo{position:absolute;left:84px;right:84px;top:236px;bottom:440px;display:flex;flex-direction:column}
.capa .conteudo{bottom:300px}
.topo{display:flex;justify-content:space-between;align-items:baseline;font-weight:500;font-size:29px;color:#5a5d86;padding-top:22px;border-top:5px solid ${OURO}}
.capa .topo{color:#c3c5e6}
h1{margin-top:44px;font-family:Caslon,serif;font-weight:400;font-size:92px;line-height:1.07;letter-spacing:-.012em;text-wrap:balance}
.capa h1{font-size:104px;margin-top:150px}
.apoio{margin-top:40px;font-size:40px;line-height:1.38;color:#33365f}
.capa .apoio{color:#dcdef3;font-size:41px;max-width:860px}
.apoio i{font-family:CaslonIt,serif;font-style:normal;color:#fff}
.troca{margin-top:70px;display:flex;align-items:baseline;gap:34px;font-family:Caslon,serif}
.troca .de{font-size:96px;color:#9a9dbd;text-decoration:line-through;text-decoration-thickness:4px}
.troca .seta{font-family:Archivo,sans-serif;font-size:60px;color:#9a9dbd}
.troca .para{font-size:150px;color:${OURO}}
.rotulo{margin-top:10px;font-size:30px;color:#5a5d86}
ol{margin-top:56px;list-style:none;display:grid;gap:0}
li{display:grid;grid-template-columns:86px 1fr;align-items:start;padding:27px 0;border-top:1.5px solid #d6d8e6;font-size:40px;line-height:1.3}
li:last-child{border-bottom:1.5px solid #d6d8e6}
li b{font-family:Caslon,serif;font-weight:400;font-size:66px;line-height:.9;color:${OURO}}
.fecho{margin-top:auto;font-family:CaslonIt,serif;font-size:43px;line-height:1.3;padding-bottom:6px}
.chamada{margin-top:auto;font-size:44px;line-height:1.3;font-weight:500;color:#fff;padding:36px 0 0;border-top:5px solid ${OURO}}
.pe{position:absolute;left:0;right:0;bottom:0;height:408px;background:${AZUL};color:#fff;padding:44px 84px 0}
.pe .marca{font-family:Caslon,serif;font-size:45px}
.pe .fonte{margin-top:14px;font-size:27px;line-height:1.4;color:#c3c5e6}
.capa .pe{height:270px;padding-top:0;background:none}
${FEED ? `body{height:1350px}
.conteudo{top:76px;bottom:216px}
.capa .conteudo{bottom:170px}
h1{font-size:80px;margin-top:34px}
.capa h1{font-size:92px;margin-top:90px}
.apoio{font-size:37px;margin-top:30px}
.capa .apoio{font-size:38px}
.troca{margin-top:44px}
.troca .para{font-size:128px}
.troca .de{font-size:84px}
ol{margin-top:34px}
li{padding:20px 0;font-size:36px}
li b{font-size:58px}
.fecho{font-size:39px}
.chamada{font-size:40px;padding-top:28px}
.pe{height:186px;padding-top:34px}
.pe .marca{font-size:40px}
.pe .fonte{font-size:25px;margin-top:10px}
.capa .pe{height:130px}` : ''}
</style></head><body class="${q.tipo === 'capa' ? 'capa' : ''}">
<div class="conteudo">
<div class="topo"><span>${q.tipo === 'capa' && !q.ultimo ? 'Do livro de Arnaldo Poggi' : 'Gestão Financeira na Média Empresa'}</span><span>${i + 1} de ${Q.length}</span></div>
<h1>${q.titulo}</h1>
${q.de ? `<div class="troca"><span class="de">${q.de}</span><span class="seta">para</span><span class="para">${q.para}</span></div><div class="rotulo">${q.rotulo}</div>` : ''}
${q.apoio ? `<p class="apoio">${q.apoio}</p>` : ''}
${q.lista ? `<ol>${q.lista.map((l, k) => `<li><b>${k + 1}</b><span>${l}</span></li>`).join('')}</ol>` : ''}
${q.fecho ? `<p class="fecho">${q.fecho}</p>` : ''}
${q.chamada ? `<p class="chamada">${q.chamada}</p>` : ''}
</div>
<div class="pe"><div class="marca">Poggi Consultoria &amp; Negócios</div>${q.tipo === 'capa' ? '' : '<div class="fonte">Do livro Gestão Financeira na Média Empresa, de Arnaldo Poggi. O livro está no link da bio.</div>'}</div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  fs.mkdirSync(path.join(__dirname, PASTA), { recursive: true });
  for (let i = 0; i < Q.length; i++) {
    const p = await b.newPage({ viewport: { width: 1080, height: ALT }, deviceScaleFactor: 1 });
    await p.setContent(html(Q[i], i));
    await p.evaluate(() => document.fonts.ready);
    const sobra = await p.evaluate(() => { const c = document.querySelector('.conteudo'); return c.scrollHeight - c.clientHeight; });
    const arq = 'livro-' + String(i + 1).padStart(2, '0') + '.jpg';
    await p.screenshot({ path: path.join(__dirname, PASTA, arq), type: 'jpeg', quality: 93 });
    console.log(sobra > 0 ? 'ESTOUROU ' + sobra : 'ok', arq);
    await p.close();
  }
  await b.close();
})();
