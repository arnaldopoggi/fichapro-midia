# Stories "Dado do dia" — @poggiconsultoria

Um story por dia, publicado pelo Windsor.ai na conta Poggi Consultoria & Negócios (id 17841404615449248).

- As artes ficam em `poggi/stories/`, com a data de publicação no nome do arquivo.
- URL pública: `https://raw.githubusercontent.com/arnaldopoggi/fichapro-midia/main/poggi/stories/<arquivo>`.
- Publicação: `instagram_create_story` com `image_url`. Story não leva legenda.
- Para gerar um lote novo: atualize `poggi/dados-AAAA-MM-DD.json` com os dados do painel, edite a lista `S` em `poggi/render_stories.js` e rode `node poggi/render_stories.js`.
- Visual: fundo branco, título em Libre Caslon Display, textos em Archivo, gráfico de linha com a série real e rodapé azul com a marca. As fontes ficam em `poggi/fontes/` e o d3 em `poggi/lib/`.
- O título é sempre uma frase com a conclusão do dado, não um rótulo.
- Cada arte traz a fonte do dado e a linha "Dados compilados pela Poggi Consultoria".
- Os números vêm do painel macro (Banco Central, IBGE e dados abertos de CNPJ). Confira o número na fonte antes de montar um lote novo.
