import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { render, routes } from './render.mjs';
import { metadata } from '../src/routes.js';

const homepage = render('/');
const featured = ['cnh', 'gba', 'robotic-arm', 'sign-quest'];
const cards = [...homepage.matchAll(/href="\/projects\/([^"]+)" class="project-click"/g)].map(match => match[1]);
assert.deepEqual(cards, [...featured, 'maverick', 'iot-sensor-hub', 'echo-me', 'portable-systems', 'meida']);
assert.match(homepage, /href="\/resume.pdf"/);
assert.match(homepage, /mailto:jshivak@illinois.edu/);
assert.ok(readFileSync('public/resume.pdf').toString('ascii',0,5) === '%PDF-');
const ids = ['work','experience','projects','skills','about','contact'];
const positions = ids.map(id => homepage.indexOf('id="' + id + '"'));
assert.ok(positions.every((pos,i) => pos >= 0 && (!i || pos > positions[i-1])));
const titles = new Set();
for (const route of routes) {
  const html = render(route);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
  assert.doesNotMatch(html, /\uFFFD|That page doesn/);
  const meta = metadata(route);
  assert.ok(!titles.has(meta.title));
  titles.add(meta.title);
  for (const [, src] of html.matchAll(/(?:src|poster)="(\/[^"?]+)"/g)) {
    assert.ok(existsSync('public' + src), 'Missing asset ' + src);
  }
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(href)) continue;
    const [page, id] = href.split('#');
    assert.ok(!page || routes.includes(page) || existsSync('public' + page), 'Missing link ' + href);
    if (id) assert.ok((page ? render(page) : html).includes('id="' + id + '"'), 'Missing id ' + href);
  }
  if (featured.includes(route.split('/')[2])) {
    for (const heading of ['Project overview','Engineering challenge','System architecture','Technical implementation','Testing and validation','Results and lessons learned']) {
      assert.ok(html.includes('<h2>' + heading + '</h2>'), route + ' missing ' + heading);
    }
    assert.match(html, /class="diagram"/);
  }
  if (process.argv.includes('--dist')) {
    const built = readFileSync('dist' + route + '/index.html', 'utf8');
    assert.ok(built.includes('<title>' + meta.title.replaceAll('&','&amp;') + '</title>'));
    assert.ok(built.includes('rel="canonical" href="' + meta.url + '"'));
    assert.ok(built.includes('<h1'));
  }
  console.log('PASS ' + route);
}
assert.match(render('/missing'), /404/);
assert.match(render('/projects/gba/'), /MiSTer-devel\/GBA_MiSTer/);
assert.match(render('/projects/robotic-arm'), /In development/);
assert.match(render('/projects/cnh'), /MCP3208/);
assert.match(render('/projects/sign-quest'), /Glenbrook South/);
console.log('PASS unknown route, project attributions, metrics and assets');

for (const route of ['/', '/projects/sign-quest']) {
  assert.match(render(route), /850 lifetime users/);
  assert.match(render(route), /href="https:\/\/signquest\.app"/);
}
assert.equal((render('/projects/gba').match(/<video /g) || []).length, 2);

for (const [slug, repo] of Object.entries({
  maverick: 'Maverick', 'iot-sensor-hub': 'IoT-Hub', meida: 'Meida',
  'robotic-arm': 'FPGA-Robot-Arm', gba: 'GBA-FPGA-Urbana'
})) {
  assert.ok(render('/projects/' + slug).includes('href="https://github.com/jshivak-public/' + repo + '"'), slug);
}
for (const route of routes) {
  assert.doesNotMatch(render(route).replace(/<[^>]*>/g, ' '), /\b(our|ours|we|jivesh|385|coursework)\b/i);
}
console.log('PASS project repositories and first-person copy');
