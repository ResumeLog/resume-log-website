// Fictional demo data for website screenshots. No real people or companies.
import fs from 'node:fs';

const NOW = Date.now();
const DAY = 86400000;
const ago = (d, h = 10) => new Date(NOW - d * DAY + h * 3600000 - 12 * 3600000).toISOString();
let n = 0;
const uid = (p) => `${p}-0000-4000-8000-${String(++n).padStart(12, '0')}`;

const JD = fs.readFileSync(new URL('./fixtures/jd.txt', import.meta.url), 'utf8');
const desc = (title, company) =>
  `${title} at ${company}.\n\nYou'll join a small product team and own features end to end. We work in React and TypeScript, ship weekly, and care about performance and accessibility.\n\nRequirements\n- 4+ years building web apps\n- Strong React and TypeScript\n- Good written communication`;

const J = [
  // title, company, location, status, daysAgo, expectations, source
  ['Senior Frontend Engineer', 'Northwind Labs', 'Remote · APAC', 'Interviewing', 9, 4200, 'linkedin'],
  ['Frontend Engineer', 'Harbourline', 'Colombo, Sri Lanka', 'Applied', 21, 3000, 'linkedin'],
  ['React Developer', 'Tidewater Analytics', 'Remote', 'Applied', 17, 3500, 'indeed'],
  ['Software Engineer, Web', 'Quillstack', 'Singapore', 'Negotiating', 26, 5200, 'ashby'],
  ['UI Engineer', 'Lumen & Co.', 'Remote · EU', 'Applied', 33, 3800, 'linkedin'],
  ['Full Stack Engineer', 'Copperfield Health', 'Bengaluru, India', 'Rejected', 40, 3200, 'glassdoor'],
  ['Senior React Engineer', 'Atlas Freight', 'Remote', 'Interviewing', 12, 4800, 'linkedin'],
  ['Frontend Developer', 'Greenbay Studio', 'Colombo, Sri Lanka', 'Saved', 1, 0, 'linkedin'],
  ['Product Engineer', 'Orbitly', 'Remote · APAC', 'Saved', 2, 0, 'ycombinator'],
  ['Web Platform Engineer', 'Kestrel Pay', 'Dubai, UAE', 'Applied', 6, 5000, 'linkedin'],
  ['Junior Frontend Engineer', 'Bluebell Learning', 'Remote', 'Ghosted', 52, 1800, 'indeed'],
  ['TypeScript Engineer', 'Fernhill Systems', 'Melbourne, Australia', 'Applied', 15, 6000, 'linkedin'],
  ['Frontend Lead', 'Saltmarsh Media', 'Remote', 'Saved', 3, 0, 'glassdoor'],
  ['Design Engineer', 'Paperkite', 'Remote · Global', 'Interviewing', 19, 4500, 'ashby'],
  ['Software Engineer', 'Riverstone Bank', 'Colombo, Sri Lanka', 'Rejected', 61, 2600, 'linkedin'],
  ['React Native Developer', 'Wayfinder Travel', 'Remote', 'Saved', 4, 0, 'linkedin'],
  ['Frontend Engineer II', 'Cobalt Robotics', 'Singapore', 'Applied', 2, 4400, 'indeed'],
  ['Senior UI Developer', 'Marigold Retail', 'Remote · APAC', 'Accepted', 70, 5600, 'linkedin'],
  ['Web Developer', 'Hollow Pine', 'Kandy, Sri Lanka', 'Ghosted', 45, 1500, 'linkedin'],
  ['Frontend Engineer', 'Sparrow Insights', 'Remote', 'Saved', 0, 0, 'ycombinator'],
];

// The shared default statuses, as the API seeds them (resume-log-be CustomJobStatuses migration).
export const jobStatuses = [
  ['Saved', 'gray'], ['Applied', 'blue'], ['Interviewing', 'orange'], ['Negotiating', 'purple'],
  ['Accepted', 'green'], ['Ghosted', 'slate'], ['Rejected', 'red'],
].map(([name, color], sortOrder) => ({ id: uid('57a75000'), name, color, userId: null, sortOrder }));
const statusOf = (name) => jobStatuses.find((s) => s.name === name);

export const jobs = J.map(([title, company, location, status, d, expectations, source]) => {
  const externalId = String(4100000000 + (n + 1) * 7919);
  const s = statusOf(status);
  return {
    id: uid('a1b2c3d4'), source, externalId,
    url: `https://www.linkedin.com/jobs/view/${externalId}/`,
    title, company, location, expectations,
    status: s.name, statusId: s.id, statusColor: s.color,
    description: title === 'Senior Frontend Engineer' ? JD : desc(title, company),
    capturedAt: ago(d), createdAt: ago(d),
  };
});

const C = [
  ['Northwind Labs', 'Software Development', '51-200 employees', 'Remote', 9],
  ['Quillstack', 'Financial Services', '201-500 employees', 'Singapore', 26],
  ['Atlas Freight', 'Transportation & Logistics', '501-1,000 employees', 'Rotterdam, Netherlands', 12],
  ['Paperkite', 'Design Services', '11-50 employees', 'Wellington, New Zealand', 19],
  ['Harbourline', 'Maritime', '201-500 employees', 'Colombo, Sri Lanka', 21],
  ['Kestrel Pay', 'Fintech', '51-200 employees', 'Dubai, UAE', 2],
  ['Tidewater Analytics', 'Data & Analytics', '11-50 employees', 'Remote', 17],
  ['Fernhill Systems', 'IT Services', '1,001-5,000 employees', 'Melbourne, Australia', 15],
];
export const companies = C.map(([name, industry, size, location, d]) => ({
  id: uid('c0ffee00'),
  linkedinCompanySlug: name.toLowerCase().replace(/[^a-z]+/g, '-'),
  url: `https://www.linkedin.com/company/${name.toLowerCase().replace(/[^a-z]+/g, '-')}/`,
  name, industry, size, location, capturedAt: ago(d, 9), createdAt: ago(d, 9),
}));

const P = [
  ['Priya Raman', 'Engineering Manager, Web', 'Northwind Labs', 8],
  ['Daniel Okafor', 'Technical Recruiter', 'Atlas Freight', 12],
  ['Sofia Lindqvist', 'Head of Design', 'Paperkite', 18],
  ['Kasun Perera', 'Senior Software Engineer', 'Harbourline', 20],
  ['Mei Tanaka', 'Talent Partner', 'Quillstack', 25],
  ['Arjun Mehta', 'Staff Engineer', 'Kestrel Pay', 1],
];
export const people = P.map(([name, headline, currentCompany, d]) => ({
  id: uid('beef0000'),
  linkedinProfileSlug: name.toLowerCase().replace(/ /g, '-') + '-demo',
  url: `https://www.linkedin.com/in/${name.toLowerCase().replace(/ /g, '-')}-demo/`,
  name, headline, currentCompany, capturedAt: ago(d, 8), createdAt: ago(d, 8),
}));

export const me = {
  id: uid('11111111'), email: 'jordan.ellis@example.com', firstName: 'Jordan', lastName: 'Ellis',
  pictureUrl: '', paddleCustomerId: null,
};

const FEATURES = ['jobs.tracked','companies.tracked','people.tracked','resumes.files','editor.files','editor.publish_pdf','ats.scans','ats.missing_keywords','ats.fix_details','ats.history'];
const LIMITS = new Set(['jobs.tracked','companies.tracked','people.tracked','resumes.files','editor.files','ats.scans']);
export const entitlements = {
  plan: { id: 'plan-pro', name: 'Pro', interval: 'month', cancelsAt: null },
  features: Object.fromEntries(FEATURES.map((k) => [k, LIMITS.has(k)
    ? { kind: 'limit', enabled: true, limit: null, resetPeriod: k === 'ats.scans' ? 'rolling_24h' : 'none', used: 3 }
    : { kind: 'flag', enabled: true, limit: null, resetPeriod: 'none', used: null }])),
};

export const resumes = [
  ['Jordan Ellis – Frontend (Northwind).pdf', 2, true],
  ['Jordan Ellis – Resume 2026.pdf', 4, false],
  ['Jordan Ellis – Full Stack.pdf', 30, false],
  ['Jordan Ellis – Design Engineer.pdf', 5, false],
].map(([fileName, d, favorite]) => ({
  id: uid('f11e0000'), fileName, size: 43724, contentType: 'application/pdf', uploadedAt: ago(d), favorite,
}));
export const editorFiles = [
  ['Jordan Ellis – Frontend.docx', 1, true],
  ['Jordan Ellis – Base resume.docx', 22, false],
].map(([fileName, d, favorite]) => ({
  id: uid('d0c00000'), fileName, size: 8651, contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', uploadedAt: ago(d), favorite,
}));

const atsResult = JSON.parse(fs.readFileSync(new URL('./fixtures/ats-result.json', import.meta.url), 'utf8'));
export const atsScan = {
  id: uid('a75c0000'), documentId: editorFiles[0].id, jobId: jobs[0].id,
  jobTitle: jobs[0].title, company: jobs[0].company, jobDescription: JD,
  score: atsResult.score, algorithmVersion: atsResult.algorithmVersion, createdAt: ago(0, 9), result: atsResult,
};

// ---- Dashboard (fe-v2 /dashboard/*) ----
// The table holds 20 jobs, but a month of real use saves more, so the chart and
// tiles use a fuller month (fictional, like everything else here).
const JOBS_PER_DAY = [2, 3, 1, 4, 3, 2, 0, 1, 3, 5, 4, 2, 3, 1, 0, 2, 4, 6, 5, 3, 2, 1, 3, 4, 2, 5, 6, 4, 3, 2];
const day = (i) => {
  const d = new Date(NOW - (JOBS_PER_DAY.length - 1 - i) * DAY);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const timeseries = JOBS_PER_DAY.map((j, i) => ({
  date: day(i), jobs: j, people: i % 3 === 0 ? 1 : 0, companies: i % 4 === 1 ? 1 : 0, resumes: i % 9 === 4 ? 1 : 0,
}));
const sum = (k) => timeseries.reduce((t, d) => t + d[k], 0);
const totalJobs = sum('jobs');
const PIPELINE = { Saved: 31, Applied: 28, Interviewing: 9, Negotiating: 3, Accepted: 1, Ghosted: 6, Rejected: 0 };
PIPELINE.Rejected = totalJobs - Object.values(PIPELINE).reduce((a, b) => a + b, 0);
export const dashboardSummary = {
  totals: { jobs: totalJobs, people: sum('people'), companies: sum('companies'), resumes: sum('resumes') },
  pipeline: {
    total: totalJobs,
    statuses: jobStatuses.filter((s) => PIPELINE[s.name] > 0).map((s) => ({
      statusId: s.id, name: s.name, color: s.color, isDefault: true, count: PIPELINE[s.name],
    })),
  },
};

// Saved or Applied for 14+ days, oldest first (FOLLOW_UP_AFTER_DAYS in resume-log-be).
const ageDays = (iso) => Math.floor((NOW - Date.parse(iso)) / DAY);
const followUpJobs = jobs
  .filter((j) => ['Saved', 'Applied'].includes(j.status) && ageDays(j.createdAt) >= 14)
  .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  .map((j) => ({
    id: j.id, title: j.title, company: j.company, location: j.location, url: j.url,
    statusId: j.statusId, status: j.status, statusColor: j.statusColor, createdAt: j.createdAt, ageDays: ageDays(j.createdAt),
  }));
export const followUps = (offset = 0, limit = 4) => ({
  total: followUpJobs.length,
  buckets: {
    over30: followUpJobs.filter((j) => j.ageDays >= 30).length,
    from21to29: followUpJobs.filter((j) => j.ageDays >= 21 && j.ageDays <= 29).length,
    from14to20: followUpJobs.filter((j) => j.ageDays >= 14 && j.ageDays <= 20).length,
  },
  items: followUpJobs.slice(offset, offset + limit),
});

// Newest saves across jobs, people and companies, like GET /dashboard/activity.
const activityAll = [
  ...jobs.map((j) => ({ type: 'job', id: j.id, title: j.title, details: [j.company, j.location], createdAt: j.createdAt })),
  ...people.map((p) => ({ type: 'person', id: p.id, title: p.name, details: [p.headline || p.currentCompany], createdAt: p.createdAt })),
  ...companies.map((c) => ({ type: 'company', id: c.id, title: c.name, details: [c.industry, c.location], createdAt: c.createdAt })),
].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
const ACTIVITY_TYPE = { jobs: 'job', people: 'person', companies: 'company' };
export const activity = (type = 'all', limit = 7) =>
  activityAll.filter((a) => type === 'all' || a.type === ACTIVITY_TYPE[type]).slice(0, limit);
