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

## O que fica de fora

Esta cópia não faz deploy. A `master` anterior continua com o site em Flutter.
