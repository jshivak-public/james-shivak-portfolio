import { createRequire } from 'node:module';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { projects, projectPath, metadata, findProject } from '../src/routes.js';

const bundle = await build({
  entryPoints: ['src/App.jsx'], platform: 'node', format: 'cjs',
  bundle: true, write: false, external: ['react']
});
const mod = { exports: {} };
new Function('require', 'module', 'exports', bundle.outputFiles[0].text)(createRequire(import.meta.url), mod, mod.exports);
export const routes = ['/', ...projects.map(projectPath)];
export const render = path => renderToString(React.createElement(mod.exports.default, { initialPath: path }));

function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
}

function page(template, path) {
  const meta = metadata(path);
  const tags = {
    description: meta.description, 'og:title': meta.title, 'og:url': meta.url,
    'og:description': meta.description, 'og:image': meta.image, 'og:image:alt': meta.alt
  };
  return template
    .replace(/<title>.*?<\/title>/, () => '<title>' + escape(meta.title) + '</title>')
    .replace(/(<link rel="canonical" href=")[^"]+/, (_, before) => before + meta.url)
    .replace(/(<meta (?:name|property)="([^"]+)" content=")[^"]+/g, (match, start, name) => tags[name] ? start + escape(tags[name]) : match)
    .replace('<body>', '<body data-route="' + (findProject(path)?.slug || '/') + '">')
    .replace('<div id="root"></div>', () => '<div id="root">' + render(path) + '</div>');
}

if (process.argv.includes('--write')) {
  const template = readFileSync('dist/index.html', 'utf8');
  for (const path of routes) {
    const directory = 'dist' + path;
    mkdirSync(directory, { recursive: true });
    writeFileSync(directory + '/index.html', page(template, path));
  }
  console.log('Rendered ' + routes.length + ' routes with HTML and page metadata.');
}
