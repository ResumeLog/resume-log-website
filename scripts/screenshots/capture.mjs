// Captures resume-log-fe-v2 screenshots with every API call answered from fixtures.mjs.
// Usage: node capture.mjs [only-name ...]
import fs from 'node:fs';
import { chromium } from 'playwright';
import * as F from './fixtures.mjs';

const APP = 'http://localhost:5181';
const API = 'http://localhost:3000';
const only = process.argv.slice(2);
const DOCX = fs.readFileSync('fixtures/jordan-ellis-resume.docx');
const PDF = fs.readFileSync('fixtures/jordan-ellis-resume.pdf');

const page1 = (items) => ({ items, total: items.length, page: 1, pageSize: 100 });
function respond(route, url, method) {
  const p = url.pathname;
  const json = (body, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
  if (method !== 'GET') return json({});
  if (p === '/auth/me') return json(F.me);
  if (p === '/entitlements/me') return json(F.entitlements);
  if (p === '/job-statuses') return json(F.jobStatuses);
  if (p === '/dashboard/summary') return json(F.dashboardSummary);
  if (p === '/dashboard/timeseries') return json(F.timeseries);
  if (p === '/dashboard/follow-ups') return json(F.followUps(+url.searchParams.get('offset') || 0, +url.searchParams.get('limit') || 4));
  if (p === '/dashboard/activity') return json(F.activity(url.searchParams.get('type') ?? 'all', +url.searchParams.get('limit') || 7));
  if (p === '/jobs') return json(page1(F.jobs));
  if (p === '/companies') return json(page1(F.companies));
  if (p === '/people') return json(page1(F.people));
  if (p.startsWith('/jobs/')) return json(F.jobs.find((j) => p.endsWith(j.id)) ?? F.jobs[0]);
  if (p === '/resumes') return json(F.resumes);
  if (p === '/editor/files') return json(F.editorFiles);
  if (/^\/resumes\/[^/]+\/content$/.test(p)) return route.fulfill({ status: 200, contentType: 'application/pdf', body: PDF });
  if (/^\/editor\/files\/[^/]+\/content$/.test(p))
    return route.fulfill({ status: 200, contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', body: DOCX });
  if (p === '/ats/scans') return json([F.atsScan].map((s) => ({ id: s.id, documentId: s.documentId, jobId: s.jobId, jobTitle: s.jobTitle, company: s.company, score: s.score, algorithmVersion: s.algorithmVersion, createdAt: s.createdAt })));
  if (p.startsWith('/ats/scans/')) return json(F.atsScan);
  if (p.startsWith('/resumes/') || p.startsWith('/editor/files/')) return json({ downloadUrl: 'about:blank' });
  console.warn('unmocked', method, p);
  return json({}, 404);
}

const shots = [
  { name: 'dashboard', path: '/dashboard' },
  // A tall window so every card renders, then each card on its own.
  { name: 'dashboard-full', path: '/dashboard', viewport: { width: 1440, height: 2000 },
    regions: { pipeline: 'Pipeline', 'follow-ups': 'Needs follow-up', 'recent-activity': 'Recent activity' } },
  { name: 'jobs', path: '/jobs' },
  { name: 'job-status', path: '/jobs', act: async (pg) => { await pg.getByRole('button', { name: 'Edit Status' }).first().click(); await pg.waitForTimeout(600); } },
  { name: 'companies', path: '/companies' },
  { name: 'people', path: '/people' },
  { name: 'resumes', path: '/resumes', wait: 3500 },
  { name: 'editor-list', path: '/editor', wait: 3500 },
  { name: 'editor-ats', path: `/editor/${F.editorFiles[0].id}`, wait: 6000 },
];

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, channel: process.env.CHROME_PATH ? undefined : 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light' });
await ctx.addInitScript(() => localStorage.setItem('rl_token', 'demo.jwt.token'));
await ctx.route(`${API}/**`, (route) => respond(route, new URL(route.request().url()), route.request().method()));
await ctx.route('**/*paddle*/**', (route) => route.abort());

for (const s of shots) {
  if (only.length && !only.includes(s.name)) continue;
  const pg = await ctx.newPage();
  if (s.viewport) await pg.setViewportSize(s.viewport);
  pg.on('pageerror', (e) => console.warn(s.name, 'pageerror', e.message));
  await pg.goto(APP + s.path, { waitUntil: 'networkidle' });
  await pg.waitForTimeout(s.wait ?? 1500);
  if (s.act) await s.act(pg);
  await pg.screenshot({ path: `shots/${s.name}.png` });
  for (const [file, name] of Object.entries(s.regions ?? {}))
    await pg.getByRole('region', { name }).screenshot({ path: `shots/${file}.png` });
  console.log('shot', s.name);
  await pg.close();
}
await browser.close();
