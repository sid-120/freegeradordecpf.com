// Sitemap Generator for freegeradordecpf.com
// Run with: node scripts/generate-sitemap.mjs

import fs from 'fs';
import path from 'path';

const siteUrl = 'https://freegeradordecpf.com';
const locales = ['pt', 'en'];
const lastmod = new Date().toISOString().split('T')[0];

// Pages for each locale (with trailing slashes for Astro routing)
const pages = [
  '/',           // Home
  '/about/',     // About page
  '/algorithm/', // Algorithm page
  '/faq/',       // FAQ page
  '/matriz-filial/', // Matriz vs Filial page
];

function generateSitemap() {
  let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
  sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" ';
  sitemap += 'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

  for (const locale of locales) {
    for (const page of pages) {
      const url = `${siteUrl}/${locale}${page}`;

      sitemap += '  <url>\n';
      sitemap += `    <loc>${url}</loc>\n`;
      sitemap += `    <lastmod>${lastmod}</lastmod>\n`;
      sitemap += '    <changefreq>weekly</changefreq>\n';
      sitemap += '    <priority>' + (page === '/' ? '1.0' : '0.8') + '</priority>\n';

      // Add alternate language URLs
      for (const altLocale of locales) {
        const altUrl = `${siteUrl}/${altLocale}${page}`;
        sitemap += `    <xhtml:link rel="alternate" hreflang="${altLocale === 'pt' ? 'pt-BR' : 'en-US'}" href="${altUrl}" />\n`;
      }
      // x-default
      sitemap += `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/pt${page}" />\n`;

      sitemap += '  </url>\n';
    }
  }

  sitemap += '</urlset>';

  // Write to public folder
  const outputPath = path.join(process.cwd(), 'public', 'sitemap.xml');
  fs.writeFileSync(outputPath, sitemap);

  console.log(`Sitemap generated at ${outputPath}`);
  console.log(`Total URLs: ${locales.length * pages.length}`);
}

generateSitemap();