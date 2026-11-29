# Felipe Sales

Site pessoal em Next.js. Português na raiz, inglês em `/en` e espanhol em `/es`.

## Rodar

```bash
npm install
cp .env.example .env
npm run dev
```

Abra `http://localhost:3000`.

As variáveis do `.env` são as mesmas de antes: `RECAPTCHA_PUBLIC_KEY`, `RECAPTCHA_SECRET_KEY` e `API_SEND_MAIL`. Sem elas, o formulário valida na página e a rota responde que o envio não foi autorizado.

## Testes

```bash
npm run lint
npm run typecheck
npm test
npx playwright install chromium webkit
npm run test:e2e
```

`npm test` cobre a validação, a rota de contato e o sitemap. O ponta a ponta sobe o site já compilado e percorre as páginas no Chromium e no WebKit, em desktop e a 390px.

O CI (`.github/workflows/ci.yaml`) roda esses mesmos passos em cada push na `master` e na `v3` e em cada pull request. Se o ponta a ponta falhar, o relatório do Playwright fica nos artefatos da execução.

## Publicar

O site roda em um Worker da Cloudflare (`felipecastrosales-site`), montado pelo OpenNext. A rota `felipecastrosales.com/*` em `wrangler.jsonc` manda o domínio para ele; sem a rota, o domínio volta para a hospedagem antiga no Firebase.

```bash
npm run preview   # o site compilado rodando localmente no runtime da Cloudflare
npm run deploy    # compila e publica
```

O `RECAPTCHA_PUBLIC_KEY` vem do `.env` na compilação. `RECAPTCHA_SECRET_KEY` e `API_SEND_MAIL` ficam como segredos do Worker (`npx wrangler secret put NOME`).

No GitHub, cada push na `master` publica depois dos testes. Para isso, o repositório precisa dos segredos `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` e `RECAPTCHA_PUBLIC_KEY`.
