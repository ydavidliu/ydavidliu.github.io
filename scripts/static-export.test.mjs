import { readFile } from 'node:fs/promises';
import { access } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';

const outputDir = join(process.cwd(), 'out');

async function assertFile(relativePath) {
  const filePath = join(outputDir, relativePath);
  await assert.doesNotReject(access(filePath), `Expected ${relativePath} in the static export`);
  return readFile(filePath, 'utf8');
}

test('exports every application route', async () => {
  const routes = [
    ['index.html', 'DAVID YIYANG LIU'],
    ['filmmaker.html', 'FILMMAKER'],
    ['researcher.html', 'RESEARCHER'],
  ];

  for (const [route, marker] of routes) {
    const html = await assertFile(route);
    assert.match(html, new RegExp(marker), `${route} should contain its page marker`);
  }
});

test('exports required landing media', async () => {
  await assertFile('background/332993.mp4');
  await assertFile('david-liu-cinematography-stills/landing-thumbs/always-have-you-01.jpg');
});

test('exports SEO discovery files', async () => {
  const robots = await assertFile('robots.txt');
  assert.match(robots, /Sitemap:/i, 'robots.txt should reference sitemap');

  const sitemap = await assertFile('sitemap.xml');
  assert.match(sitemap, /<loc>.*https:\/\/ydavidliu\.github\.io.*<\/loc>/i, 'sitemap.xml should include the root GitHub Pages URL');

  const llms = await assertFile('llms.txt');
  assert.match(llms, /David Yiyang Liu/i, 'llms.txt should describe the person and site');
  assert.match(llms, /Narrative Theory|Large Language Models|Filmmaker/i, 'llms.txt should include core expertise markers');

  const ai = await assertFile('ai.txt');
  assert.match(ai, /David Yiyang Liu/i, 'ai.txt should describe the same site summary for AI crawlers');
});

test('exports the CV and links to it from the researcher page', async () => {
  await assertFile('researcher/David-Yiyang-Liu-CV.pdf');
  const html = await assertFile('researcher.html');
  assert.match(html, /href="[^"]*\/researcher\/David-Yiyang-Liu-CV\.pdf"/, 'researcher.html should link to the CV');
});

test('exports a not-found page', async () => {
  await assertFile('404.html');
});
