// Builds dist/llms-full.txt from the rendered guide pages so the AI-readable
// copy always matches what is on the site. Runs after `astro build`.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const site = 'https://pentax67guide.com';

const order = [
  '', 'versions', 'specs', 'viewfinders', 'waist-level-finder', 'lenses',
  'lenses/105mm-f2-4', 'lenses/75mm-f4-5', 'lenses/90mm-f2-8', 'lenses/165mm-f2-8', 'lenses/55mm-f4',
  'lenses/45mm-f4', 'lenses/135mm-f4-macro', 'lenses/200mm-f4', 'lenses/35mm-fisheye',
  'manual', 'mirror-lockup', 'film', 'accessories', 'battery', 'troubleshooting', 'repair', 'buying-guide', 'compare', 'glossary', 'sample-images', 'about',
];

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('index.html') ? [p] : [];
  });

const found = new Map(walk(dist).map((p) => [relative(dist, p).replace(/\/?index\.html$/, ''), p]));
const slugs = [...order.filter((s) => found.has(s)), ...[...found.keys()].filter((s) => !order.includes(s)).sort()];

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');

function toText(html) {
  let a = (html.match(/<article[\s\S]*?<\/article>/) || [''])[0];
  a = a
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<nav[\s\S]*?<\/nav>/g, '')
    .replace(/<aside[\s\S]*?<\/aside>/g, '')
    .replace(/<section[^>]*aria-labelledby="related-heading"[\s\S]*?<\/section>/g, '')
    .replace(/<figure[\s\S]*?<\/figure>/g, '')
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/g, '\n# $1\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, '\n## $1\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, '\n### $1\n')
    .replace(/<h4[^>]*>([\s\S]*?)<\/h4>/g, '\n#### $1\n')
    .replace(/<summary[^>]*>([\s\S]*?)<\/summary>/g, '\n**Q: $1**\n')
    .replace(/<li[^>]*>/g, '\n- ')
    .replace(/<tr[^>]*>/g, '\n|')
    .replace(/<\/t[dh]>/g, ' |')
    .replace(/<dt[^>]*>/g, '\n**')
    .replace(/<\/dt>/g, '**')
    .replace(/<dd[^>]*>/g, ': ')
    .replace(/<\/(p|div|ul|ol|table|details)>/g, '\n')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '');
  return decode(a)
    .split('\n')
    .map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .filter((l, i, arr) => l || (arr[i - 1] && arr[i - 1].trim()))
    .join('\n')
    .trim();
}

const parts = [
  '# Pentax 67 Guide: full text',
  '',
  '> The complete Pentax 67 / Pentax 6x7 guide by Page Sands, a Pentax 6x7 shooter in Charleston, SC. Each section below is one page of the site, with its URL.',
  '',
];
for (const s of slugs) {
  const html = readFileSync(found.get(s), 'utf8');
  parts.push('---', '', `URL: ${site}/${s ? `${s}/` : ''}`, '', toText(html), '');
}
writeFileSync(join(dist, 'llms-full.txt'), parts.join('\n'));
console.log(`llms-full.txt: ${slugs.length} pages`);
