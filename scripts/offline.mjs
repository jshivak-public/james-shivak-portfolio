import { readFileSync, writeFileSync } from 'node:fs';

// Also works on machines that cannot connect to a loopback server.
// Keep the media next to this file. JavaScript is inline to avoid file URL module restrictions.
const html = readFileSync('index.html','utf8');
const built = readFileSync('dist/index.html', 'utf8');
const js = built.match(/<script [^>]*src="(\/assets\/[^"]+\.js)"/)[1];
const css = built.match(/<link [^>]*href="(\/assets\/[^"]+\.css)"/)[1];
const bundle = readFileSync('dist' + js, 'utf8').replace(/<\/script/gi, '<\\/script');
const style = readFileSync('dist' + css, 'utf8');
writeFileSync('dist/preview.html', html
  .replace(/<link [^>]*data-header-fonts[^>]*>/, '')
  .replace(/href="\//g, 'href="./')
  .replace('</head>', () => '<meta name="robots" content="noindex"><style>' + style + '</style></head>')
  .replace('<script type="module" src="/src/main.jsx"></script>', () => '<script type="module">' + bundle + '</script>'));
console.log('Open dist/preview.html in a browser for the offline preview.');
