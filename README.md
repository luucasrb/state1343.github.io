# State #1343 – site

Site estático para o GitHub Pages. Não precisa de servidor nem de build.

## Estrutura

```
index.html            página (estrutura)
css/styles.css        visual
js/app.js             lógica (timers, agenda, alianças, Leaders…)
js/i18n.js            traduções (EN, DE, KO, JA, PT-BR, PL, FR, ZH, ES, AR, ZH-TW)
data/site-data.js     ← DADOS: horários, links do Discord, histórico, adversário
img/                  imagens (WebP) e ícones
favicon.ico, apple-touch-icon.png
.nojekyll             avisa o GitHub Pages para servir os arquivos como estão
```

## Publicar no GitHub Pages

1. No repositório, clique em **Add file → Upload files**.
2. Arraste **todo o conteúdo** desta pasta (as pastas `css`, `js`, `data`, `img` e os arquivos soltos) para a área de upload. O GitHub mantém as pastas.
3. Clique em **Commit changes**. O `index.html` antigo é substituído.
4. **Não apague o arquivo `CNAME`** que já existe no repositório: ele guarda o domínio `state1343.com`.
5. Aguarde de 1 a 10 minutos e recarregue o site.

## Atualizar dados (sem mexer no código)

1. No GitHub, abra `data/site-data.js` e clique no ícone de lápis (**Edit this file**).
2. Altere o que precisar, seguindo os comentários do próprio arquivo.
3. Clique em **Commit changes**.

Exemplos:

- Novo horário de Bear Trap: `bearTrap: ["19:00", "20:00"]`
- Horário com nome: `canyonClash: ["21:00 (Legion 1)", "19:00 (Legion 2)"]`
- Link do Discord: `discord: "https://discord.gg/xxxx"`
- Próximo adversário: `nextOpponent: "S1408"` (vazio = TBD)
- Nova batalha no histórico: acrescente uma linha
  `{ date: "2027-01-02", opponent: "S1234", result: "conquered" },`
  (`conquered`, `repelled` ou `lost`)

Se algo estiver com formato errado, o site mostra uma **faixa vermelha no topo** dizendo o que corrigir. O restante continua funcionando.

O GitHub Pages pode levar até cerca de 10 minutos para mostrar a mudança, porque os navegadores guardam cópia dos arquivos.

## Ver no computador antes de publicar

Basta abrir o `index.html` com dois cliques. As fontes do Google só carregam com internet.

## Observações

- As traduções ficam em `js/i18n.js`. Cada linha tem o texto em inglês e as traduções, nesta ordem: EN, DE, KO, JA, PT-BR, PL, FR, ZH, ES, AR, ZH-TW. O texto em inglês precisa ser idêntico ao da página.
- Quando `css/styles.css` ou `js/app.js` mudarem, o número `?v=…` no `index.html` também muda, para os navegadores baixarem a versão nova.
