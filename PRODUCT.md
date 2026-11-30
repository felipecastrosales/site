# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Quem chega pelo nome, por um link, pela Família Católica ou por um conteúdo, e quer saber quem é Felipe Sales e escrever para ele. São quatro grupos com uma só voz: famílias que vêm da Família Católica, gente de tecnologia, quem é as duas coisas e os curiosos. Ninguém está contratando um produto da Sua Música; a pessoa precisa reconhecer uma pessoa.

## Product Purpose

Site pessoal. Existe para a pessoa ser encontrada, entendida e contactada. Sucesso é sair da primeira tela sabendo que ele fundou a Família Católica e trabalha hoje como desenvolvedor na Sua Música, com um caminho óbvio para escrever. A trajetória e os canais confirmam isso; não substituem.

## Positioning

A primeira leitura é **Fundador da Família Católica.** Logo abaixo vem o trabalho atual: desenvolvedor na Sua Música, de 2022 até hoje (é o emprego atual, não passado). Publicar no Instagram e no YouTube é a terceira atividade atual. A Sua Música é um fato, não a marca do site. Um site de empresa, de paróquia, de curso ou de um único aplicativo não poderia dizer isso.

Decidido em 27 nov 2026. Isso substitui o posicionamento de 23 nov ("programador que usa IA bem" como primeira leitura). Se essa frase continua como linha de apoio ainda está em aberto (ver `DESIGN.md`, Open questions).

## Operating Context

Leitura curta no celular, inclusive Safari, e no desktop. O visitante troca o idioma no header. Português não tem prefixo; inglês e espanhol usam o mesmo caminho (`/en`, `/es`). Não há redirecionamento pelo idioma do navegador. O contato é um formulário.

## Capabilities and Constraints

A home é uma página só, com rolagem: início, experiência, conteúdo e contato em sequência, e o menu leva a cada seção (27 nov 2026). As páginas próprias de cada seção continuam existindo para links diretos e busca. Doze URLs indexáveis e um 404 no idioma da página.

Fatos que o texto pode usar, sem inventar cargo, métrica ou case:

- Família Católica: fundador e desenvolvedor, desde setembro de 2026. É um app católico (iOS e Android) para a família viver a fé no dia a dia: o casal, os filhos e a casa (familiacatolica.app; projeto em ~/projects/meus/fc).
- Sua Música, ago. 2022–hoje, desenvolvedor, tempo integral, remoto. O app tem mais de 10 milhões de usuários por mês (informado por ele em 27 nov 2026). Trabalho: performance e memória, plugins iOS/Android, refatoração de modelagem de dados e interface, testes e cobertura, arquitetura e interface, correção de erros, testes A/B.
- Solução Sistemas, fev.–ago. 2022, desenvolvedor freelance, remoto: app para restaurantes e supermercados (autenticação, carrinho, pedidos).
- Rocketseat, jun. 2021–ago. 2022, Developer Instructor · Community Experience (estágio até jan. 2022, depois efetivado), remoto.
- Udemy, out. 2020–ago. 2022, auxiliar de ensino freelance, remoto; criou o cronograma de dois cursos com o instrutor Daniel Ciolfi.
- Faz aplicativos iOS e Android, sites e apps desktop (informado por ele em 29 nov 2026).
- Programador desde 2020 (na Experiência: "Sendo programador"). O código público está no GitHub. Apps de curso não viram case.
- Links: GitHub, LinkedIn, Instagram, YouTube (`https://www.youtube.com/@felipecastrosales`). Assinatura `@felipecastrosales`.
- Udemy só na experiência. Discord, Stack Overflow e Medium ficam de fora.
- A frase "Deep Code. Way Code." e o título "Social Links" ficam de fora.
- Sem as cores da Família Católica neste site.

O formulário envia `sender_name`, `source_email`, `template_subject`, `template_body` para a API existente, só depois do reCAPTCHA v3 no servidor (score mínimo 0,5). Validação: nome 3–50, e-mail válido, assunto 5–60, mensagem 10–300, cada um com ao menos uma letra. Sem SDK do Firebase.

Sobre IA: não há prova, ferramenta ou métrica confirmada sobre esse uso. Se a frase ficar, o texto não inventa nenhuma.

Pode parecer currículo. Não pode parecer currículo decorado: seções iguais, cartões, lista de habilidades e métricas estão errados.

## Brand Commitments

Nome Felipe Sales. Voz na primeira pessoa. Domínio felipecastrosales.com. Handle `@felipecastrosales`. O nome é a marca; não há logo.

Em 23 nov 2026 ele escolheu a estrutura comum de site pessoal e pediu que ela fosse bonita e não tão minimalista. Rejeitou rauno.me como referência. Em 27 nov 2026 rejeitou a versão de parede azul e escolheu um documento em papel claro, com Apple como régua de qualidade (ver `DESIGN.md`).

## Evidence on Hand

Trajetória, canais e o repositório público no GitHub. O único número confirmado é o da Sua Música (mais de 10 milhões de usuários por mês). Não há depoimento, número de audiência, cargo além dos papéis acima, nem case. Nada disso pode ser fabricado.

## Product Principles

- A pessoa vem antes do emprego.
- Fundador da Família Católica é a primeira leitura; o trabalho atual na Sua Música vem logo depois e fica na home.
- Só entra fato combinado. Prova que não existe não aparece.
- Escrever é a ação. O resto é leitura.
- O celular é a primeira leitura, não uma redução do desktop.

## Accessibility & Inclusion

Web móvel de primeira classe, inclusive Safari. Corpo com cerca de 18px, campo com pelo menos 16px. WCAG AA nos temas claro e escuro. Foco visível. Três idiomas com o mesmo caminho. Sem depender de movimento para ler o texto.
