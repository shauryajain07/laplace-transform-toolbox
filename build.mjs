import fs from 'node:fs';
import { marked } from 'marked';
import katex from 'katex';

const source = fs.readFileSync('source.md', 'utf8');
const maths = [];

let text = source.replace(/\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g, (_, block, inline) => {
  const display = block !== undefined;
  const html = katex.renderToString((block ?? inline).trim(), {
    displayMode: display,
    throwOnError: true,
    output: 'htmlAndMathml',
    strict: 'error',
  });
  maths.push(display
    ? '<div class="equation" tabindex="0" aria-label="Scrollable equation">' + html + '</div>'
    : html);
  return 'MATHPLACEHOLDER' + (maths.length - 1) + 'END';
});

let body = marked.parse(text).replace(/MATHPLACEHOLDER(\d+)END/g, (_, index) => maths[+index]);
const headings = [];
body = body.replace(/<h2>(.*?)<\/h2>/g, (_, title) => {
  const id = 'section-' + headings.length;
  headings.push({ title, id });
  return '<h2 id="' + id + '">' + title + '</h2>';
});
body = body
  .replace(/<table>/g, '<div class="table-scroll" tabindex="0" aria-label="Scrollable formula table"><table>')
  .replace(/<\/table>/g, '</table></div>');

fs.mkdirSync('dist/assets', { recursive: true });
fs.copyFileSync('public/index.html', 'dist/index.html');
fs.copyFileSync('public/map.css', 'dist/map.css');
fs.copyFileSync('public/map.js', 'dist/map.js');
fs.cpSync('node_modules/katex/dist/fonts', 'dist/assets/fonts', { recursive: true });
fs.copyFileSync('node_modules/katex/dist/katex.min.css', 'dist/assets/katex.min.css');

const css = fs.readFileSync('style.css', 'utf8');
const referencePage = [
  '<!doctype html><html lang="en"><head>',
  '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
  '<meta name="description" content="The supplied MATH1851 Laplace Transform Toolbox brief, preserved in order with readable mathematical notation.">',
  '<title>MATH1851 · The Laplace Transform Toolbox</title>',
  '<link rel="stylesheet" href="assets/katex.min.css"><style>', css, '</style></head><body>',
  '<header><strong>MATH1851 / LAPLACE</strong><button id="theme" aria-pressed="false">Dark mode</button></header>',
  '<div class="layout"><aside><nav aria-label="Contents"><p>ON THIS PAGE</p>',
  headings.map((heading) => '<a href="#' + heading.id + '">' + heading.title + '</a>').join(''),
  '</nav></aside><main><div class="eyebrow">The source, clearly typeset</div>',
  '<h1>The Laplace<br>Transform Toolbox</h1>',
  '<p class="intro">An ordered reference edition of your supplied MATH1851 learning-tool brief. The original requirements are preserved below, with mathematical notation typeset for reading.</p>',
  '<div class="workflow" aria-label="Core workflow"><span>Forward Laplace</span><span>Algebra</span><span>Inverse Laplace</span></div>',
  '<article>', body, '</article>',
  '<footer>Source: Pasted text(4).txt · Content and order preserved. This page presents the supplied brief; it does not certify alignment with lecture materials that were not supplied.</footer>',
  '</main></div><script>const b=document.getElementById("theme");b.onclick=()=>{const dark=document.body.classList.toggle("dark");b.textContent=dark?"Light mode":"Dark mode";b.setAttribute("aria-pressed",dark)};</script></body></html>',
].join('');

fs.writeFileSync('dist/reference.html', referencePage);
console.log(JSON.stringify({ equations: maths.length, sections: headings.length, mathErrors: 0, sourceLines: source.split('\n').length }));
