import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

/*
 * Pré-render leve de meta tags por rota.
 *
 * Este script NÃO faz SSR nem pré-renderiza o conteúdo das páginas: ele só
 * copia o dist/index.html gerado pelo Vite para cada rota conhecida e troca
 * título, descrição e tags sociais. Assim, buscadores e pré-visualizações de
 * link recebem a meta certa mesmo antes de o React executar.
 *
 * O conteúdo HTML pré-renderizado de verdade (texto das páginas no HTML) é
 * um passo futuro, separado deste ajuste.
 */

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");
const siteUrl = "https://www.edificore.com.br";

// Mesmos textos de PAGE_META em src/App.tsx.
const pages = {
  sobre: {
    title: "Sobre — EdifiCore",
    description:
      "Conheça o EdifiCore, o sistema de gestão de obras que reúne etapas, materiais, equipe, vendas e finanças em um só lugar.",
  },
  contato: {
    title: "Contato — EdifiCore",
    description:
      "Fale com a equipe do EdifiCore: dúvidas, propostas e solicitação de acesso.",
  },
  suporte: {
    title: "Suporte — EdifiCore",
    description:
      "Central de suporte do EdifiCore: como abrir um chamado e respostas para as dúvidas mais comuns.",
  },
  privacidade: {
    title: "Política de Privacidade — EdifiCore",
    description: "Como o EdifiCore trata dados pessoais, conforme a LGPD.",
  },
  termos: {
    title: "Termos de Uso — EdifiCore",
    description: "Condições de uso do sistema EdifiCore.",
  },
};

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceTitle(html, title) {
  return html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`,
  );
}

function replaceMetaContent(html, attribute, key, value) {
  const pattern = new RegExp(
    `(<meta\\b(?=[^>]*\\b${attribute}="${key}")[^>]*\\bcontent=")[^"]*(")`,
    "i",
  );
  if (!pattern.test(html)) {
    throw new Error(`Meta ${attribute}="${key}" não encontrada no dist/index.html`);
  }
  return html.replace(pattern, `$1${escapeHtml(value)}$2`);
}

function replaceCanonical(html, url) {
  const pattern = /(<link\b(?=[^>]*\brel="canonical")[^>]*\bhref=")[^"]*(")/i;
  if (!pattern.test(html)) {
    throw new Error('Link rel="canonical" não encontrado no dist/index.html');
  }
  return html.replace(pattern, `$1${escapeHtml(url)}$2`);
}

const homeHtml = await readFile(path.join(distDir, "index.html"), "utf8");

for (const [route, meta] of Object.entries(pages)) {
  const url = `${siteUrl}/${route}`;
  let html = replaceTitle(homeHtml, meta.title);
  html = replaceMetaContent(html, "name", "description", meta.description);
  html = replaceMetaContent(html, "property", "og:title", meta.title);
  html = replaceMetaContent(html, "property", "og:description", meta.description);
  html = replaceMetaContent(html, "property", "og:url", url);
  html = replaceMetaContent(html, "name", "twitter:title", meta.title);
  html = replaceMetaContent(html, "name", "twitter:description", meta.description);
  html = replaceCanonical(html, url);

  const routeDir = path.join(distDir, route);
  await mkdir(routeDir, { recursive: true });
  await writeFile(path.join(routeDir, "index.html"), html);
  console.log(`prerender: dist/${route}/index.html`);
}
