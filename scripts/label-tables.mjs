// Post-build: label every cell of tables that have 3+ header columns, so CSS can
// stack them into cards on phones without client-side JS (no layout shift).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve(process.argv[2] ?? 'dist');
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

let tables = 0;
for await (const file of htmlFiles(dist)) {
  const html = await readFile(file, 'utf8');
  const out = html.replace(/<table([^>]*)>([\s\S]*?)<\/table>/g, (whole, attrs, body) => {
    const head = body.match(/<thead[^>]*>([\s\S]*?)<\/thead>/);
    if (!head) return whole;
    const labels = [...head[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => strip(m[1]));
    if (labels.length < 3) return whole;
    tables++;
    const tbody = body.replace(/<tbody([^>]*)>([\s\S]*?)<\/tbody>/, (_, ba, rows) =>
      `<tbody${ba}>` +
      rows.replace(/<tr([^>]*)>([\s\S]*?)<\/tr>/g, (__, ra, cells) => {
        let i = 0;
        return `<tr${ra}>` + cells.replace(/<td(?=[\s>])/g, () => `<td data-label="${attr(labels[i++] ?? '')}"`) + '</tr>';
      }) +
      '</tbody>');
    const cls = /class="/.test(attrs) ? attrs.replace(/class="/, 'class="stack ') : `${attrs} class="stack"`;
    return `<table${cls}>${tbody}</table>`;
  });
  if (out !== html) await writeFile(file, out);
}
console.log(`label-tables: ${tables} tables labeled`);
