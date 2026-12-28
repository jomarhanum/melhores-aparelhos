import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/url.mjs';
import { artigos } from './src/data/artigos.mjs';
import { categorias } from './src/data/categorias.mjs';

const hubs = new Set(categorias.map((c) => c.hub));
const img = (path, caption) => ({ url: `${SITE_URL}${path}`, caption });
const fotoAutor = img('/images/autor-jomar-hanum-2026b-400.jpg', 'Jomar Hanum, editor-chefe do Melhores Aparelhos');
const ultimaAtualizacao = artigos.map((a) => a.atualizado).sort().at(-1);

// Páginas fixas: prioridade, frequência, data da última alteração real e imagens.
const paginas = {
  '/': { priority: 1.0, changefreq: 'weekly', lastmod: ultimaAtualizacao, img: [img('/images/produtos/electrolux-sp12f.webp', 'Ilustração de ar-condicionado portátil')] },
  '/guias/': { priority: 0.7, changefreq: 'weekly', lastmod: ultimaAtualizacao },
  '/cozinha/': { priority: 0.8, changefreq: 'weekly', lastmod: ultimaAtualizacao },
  '/climatizacao/': { priority: 0.8, changefreq: 'weekly', lastmod: ultimaAtualizacao },
  '/autor/jomar-hanum/': { priority: 0.6, changefreq: 'monthly', lastmod: '2026-10-25', img: [fotoAutor] },
  '/sobre/': { priority: 0.5, changefreq: 'monthly', lastmod: '2026-10-19', img: [fotoAutor] },
  '/contato/': { priority: 0.5, changefreq: 'yearly', lastmod: '2026-10-19' },
  '/politica-de-privacidade/': { priority: 0.3, changefreq: 'yearly', lastmod: '2026-10-19' },
  '/termos-de-uso/': { priority: 0.3, changefreq: 'yearly', lastmod: '2026-10-19' },
  '/divulgacao-de-afiliados/': { priority: 0.3, changefreq: 'yearly', lastmod: '2026-10-19' },
};

// Artigos: dados vêm do registro em src/data/artigos.mjs.
for (const a of artigos) {
  const hub = hubs.has(a.url);
  paginas[a.url] = {
    priority: hub ? 0.9 : a.categoria === 'Guia' ? 0.7 : 0.8,
    changefreq: hub ? 'weekly' : 'monthly',
    lastmod: a.atualizado,
    img: [img(a.imagem, `Ilustração: ${a.h1}`)],
  };
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  // CSS embutido no HTML: nenhuma folha de estilo bloqueando a primeira pintura.
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/busca/'),
      serialize(item) {
        const cfg = paginas[new URL(item.url).pathname];
        if (cfg) Object.assign(item, cfg);
        return item;
      },
    }),
  ],
});
