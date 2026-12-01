/*
 * Product screenshots. Captured from the real dashboard and extension running on
 * fictional demo data ("Jordan Ellis", made-up companies) — see
 * resume-log-ai-kb/features/RES-24-website-overhaul.md for how to regenerate.
 */
import atsPanel from '../assets/screens/ats-panel.webp'
import companiesTable from '../assets/screens/companies-table.webp'
import dashboard from '../assets/screens/dashboard.webp'
import editorAts from '../assets/screens/editor-ats.webp'
import extensionDetected from '../assets/screens/extension-detected.webp'
import extensionSaved from '../assets/screens/extension-saved.webp'
import followUps from '../assets/screens/follow-ups.webp'
import jobStatus from '../assets/screens/job-status.webp'
import jobsTable from '../assets/screens/jobs-table.webp'
import peopleTable from '../assets/screens/people-table.webp'
import pipeline from '../assets/screens/pipeline.webp'
import recentActivity from '../assets/screens/recent-activity.webp'
import resumeLibrary from '../assets/screens/resume-library.webp'
import companiesTableSmall from '../assets/screens/companies-table-800.webp'
import dashboardSmall from '../assets/screens/dashboard-800.webp'
import editorAtsSmall from '../assets/screens/editor-ats-800.webp'
import jobStatusSmall from '../assets/screens/job-status-800.webp'
import jobsTableSmall from '../assets/screens/jobs-table-800.webp'
import peopleTableSmall from '../assets/screens/people-table-800.webp'
import pipelineSmall from '../assets/screens/pipeline-800.webp'
import resumeLibrarySmall from '../assets/screens/resume-library-800.webp'

export type Screen = { src: string; srcSet?: string; width: number; height: number; alt: string }

export const screens = {
  dashboard: {
    src: dashboard, srcSet: `${dashboardSmall} 800w, ${dashboard} 1600w`, width: 1600, height: 1000,
    alt: 'ResumeLog dashboard: jobs, people, companies and resumes saved in the last 30 days, and a chart of jobs saved per day',
  },
  pipeline: {
    src: pipeline, srcSet: `${pipelineSmall} 800w, ${pipeline} 1400w`, width: 1400, height: 645,
    alt: 'Pipeline chart: of 86 jobs saved, 55 applied to, 13 interviewed and 4 negotiated, with the count in each status',
  },
  followUps: {
    src: followUps, width: 1000, height: 1183,
    alt: 'Needs follow-up card: four jobs applied to 15 to 33 days ago, oldest first, each with an Update status button',
  },
  recentActivity: {
    src: recentActivity, width: 1000, height: 1183,
    alt: 'Recent activity feed listing jobs, people and companies saved today, yesterday and earlier this week',
  },
  jobsTable: {
    src: jobsTable, srcSet: `${jobsTableSmall} 800w, ${jobsTable} 1600w`, width: 1600, height: 867,
    alt: 'Jobs table with job, company, status, salary expectation and description columns',
  },
  jobStatus: {
    src: jobStatus, srcSet: `${jobStatusSmall} 800w, ${jobStatus} 1100w`, width: 1100, height: 437,
    alt: 'Status menu open on a job: Saved, Applied, Interviewing, Negotiating and an option to create your own status',
  },
  companiesTable: {
    src: companiesTable, srcSet: `${companiesTableSmall} 800w, ${companiesTable} 1600w`, width: 1600, height: 511,
    alt: 'Companies table with name, industry, size, LinkedIn page and location',
  },
  peopleTable: {
    src: peopleTable, srcSet: `${peopleTableSmall} 800w, ${peopleTable} 1600w`, width: 1600, height: 467,
    alt: 'People table with recruiters and hiring managers: name, job title, company and LinkedIn profile',
  },
  editorAts: {
    src: editorAts, srcSet: `${editorAtsSmall} 800w, ${editorAts} 1600w`, width: 1600, height: 1000,
    alt: 'Resume editor with the ATS match panel open: a score of 83 out of 100, a breakdown, and missing and found keywords',
  },
  atsPanel: {
    src: atsPanel, width: 720, height: 1704,
    alt: 'ATS match panel showing a score of 83, a category breakdown and missing keywords',
  },
  resumeLibrary: {
    src: resumeLibrary, srcSet: `${resumeLibrarySmall} 800w, ${resumeLibrary} 1400w`, width: 1400, height: 797,
    alt: 'Resume library with thumbnails of tailored resume PDFs, grouped into favorites, this week and older',
  },
  extensionDetected: {
    src: extensionDetected, width: 800, height: 1720,
    alt: 'ResumeLog side panel on a LinkedIn job: "Job posting on LinkedIn" with a Save job button',
  },
  extensionSaved: {
    src: extensionSaved, width: 800, height: 1720,
    alt: 'ResumeLog side panel after saving: the job saved to Jobs and a history of synced jobs',
  },
} satisfies Record<string, Screen>

export type ScreenKey = keyof typeof screens
