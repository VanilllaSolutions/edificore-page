# Alterações na landing do EdifiCore

Ajuste estrutural de entrega, sem mudar visual, textos das páginas ou a lógica do formulário/Resend.

## O que mudou

- O CSS saiu de dentro do `src/App.tsx` e foi para `src/index.css`, importado em `src/main.tsx`. Isso elimina o flash sem estilização ao abrir o site.
- As fontes (Plus Jakarta Sans, Inter e Material Symbols) agora carregam por `<link>` com `preconnect` no `index.html`, em vez de `@import` dentro do CSS.
- `index.html` agora está em `pt-BR`, com título, descrição, `theme-color`, canonical e tags Open Graph/Twitter da home.
- As páginas ganharam rotas reais: `/sobre`, `/contato`, `/suporte`, `/privacidade` e `/termos`. A navegação usa `history.pushState` e o botão voltar do navegador funciona (`popstate`). Nenhuma biblioteca nova foi adicionada.
- `vercel.json` adiciona rewrite de fallback só para essas rotas. `/api/lead` e os arquivos públicos não são capturados.
- `scripts/prerender.mjs` roda depois do `vite build` e gera um `index.html` por rota com título e meta tags próprios. É pré-render leve de meta tags, não SSR do conteúdo.
- `public/llms.txt`, `public/robots.txt` e `public/sitemap.xml` foram adicionados. O sitemap lista a home e as cinco páginas.

## O que fazer

1. Substituir os arquivos do projeto por esta versão.
2. Conferir com `npm install` e `npm run build`, se quiser testar localmente.
3. Fazer commit e deploy na Vercel.
4. Depois do deploy, abrir `/sobre`, `/llms.txt`, `/robots.txt` e `/sitemap.xml` para conferir.

As variáveis de ambiente da Vercel não mudam. O `api/lead.js` não foi alterado.
