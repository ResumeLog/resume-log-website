import { motion } from 'framer-motion'
import { ArrowRight, BellRing, Bookmark, FileText, Gauge, Lock } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import ScreenshotFrame from '../components/ScreenshotFrame'
import { FaqSection } from '../components/content'
import { Label, Lede, Pill, Section, Stage } from '../components/ui'
import { faqGroups } from '../data/faqs'
import { landingPages } from '../data/landing'
import { AtsScore, CaptureFlow, FollowUpOrbit, JobBoards, StatusBoard } from '../components/vignettes'
import { dashboardUrl, extensionUrl } from '../lib/links'
import { proPrice, proYearlyPrice } from '../lib/pricing'
import { screens } from '../lib/screens'

const strip = [
  { icon: Bookmark, text: 'Save jobs, people and companies from job boards' },
  { icon: Gauge, text: 'ATS check, scored in six parts' },
  { icon: FileText, text: 'Edit Word resumes, publish PDFs' },
  { icon: BellRing, text: 'Follow-up reminders' },
]

type Step = { id: string; name: string; lead: string; tail: string; visual: ReactNode; label?: string }

const steps: Step[] = [
  {
    id: 'capture',
    name: 'Capture',
    lead: 'Save it while you’re looking at it.',
    tail: 'The side panel sits next to the job board: LinkedIn, Indeed, Glassdoor, Ashby and Y Combinator. Press Save and the job, company or person is in your log, full description included.',
    visual: (
      <Stage className="flex justify-center gap-6 px-6 pt-10 pb-0 sm:gap-10">
        <ScreenshotFrame {...screens.extensionDetected} variant="panel" className="w-[42%] max-w-[250px] translate-y-6" />
        <ScreenshotFrame {...screens.extensionSaved} variant="panel" className="w-[42%] max-w-[250px] translate-y-14" />
      </Stage>
    ),
  },
  {
    id: 'organise',
    name: 'Organise',
    lead: 'Every application, one table.',
    tail: 'Status, salary expectation, the CV you sent and the original posting, all on one row you can sort and customise.',
    visual: (
      <Stage bleed>
        <ScreenshotFrame {...screens.jobsTable} />
      </Stage>
    ),
  },
  {
    id: 'tailor',
    name: 'Tailor',
    lead: 'Fix your resume for this job.',
    tail: 'Run an ATS check against the job you saved. You get a score in six parts, the keywords you’re missing and specific fixes.',
    visual: (
      <Stage bleed="left">
        <ScreenshotFrame {...screens.editorAts} />
      </Stage>
    ),
  },
  {
    id: 'follow-up',
    name: 'Follow up',
    label: 'Pro',
    lead: 'Follow up before it goes cold.',
    tail: 'Applications with no reply after two weeks are listed for you, next to a funnel that shows where things usually stall.',
    visual: (
      <Stage className="flex items-start justify-center gap-4 p-6 sm:gap-6 sm:p-10">
        <ScreenshotFrame {...screens.followUps} variant="plain" className="w-1/2 max-w-[340px]" />
        <ScreenshotFrame {...screens.recentActivity} variant="plain" className="w-1/2 max-w-[340px] translate-y-8" />
      </Stage>
    ),
  },
]

const bento: { title: string; body: string; visual: ReactNode; label?: string }[] = [
  {
    title: 'Every board you search on.',
    body: 'Save from LinkedIn, Indeed, Glassdoor, Ashby and Y Combinator, with more job boards on the way.',
    visual: <JobBoards className="h-[300px]" />,
  },
  {
    title: 'Statuses that move with you.',
    body: 'Bookmarked to Applied to Interviewing in a click. Your response rate is worked out from them.',
    visual: <StatusBoard className="h-[300px]" />,
  },
  {
    title: 'A score you can read.',
    body: 'Six parts, the keywords you have, and the ones you’re missing for this specific job.',
    visual: <AtsScore className="h-[300px]" />,
  },
  {
    title: 'Nothing goes quiet unnoticed.',
    label: 'Pro',
    body: 'Two weeks without a reply and the job is flagged for a follow-up.',
    visual: <FollowUpOrbit className="h-[300px]" />,
  },
]

/** Home FAQ: the "what is it / is it free / is it an ATS" questions people (and answer engines) ask first. */
const homeFaqs = faqGroups[0].faqs.slice(0, 3)

/** One line per use-case landing page. */
const useCases: Record<string, string> = {
  'job-application-tracker': 'Every application, status and resume in one table.',
  'job-tracker-chrome-extension': 'Save from a side panel on five job boards, with more coming.',
  'linkedin-job-tracker': 'Save LinkedIn jobs, recruiters and companies.',
  'ats-resume-checker': 'Score your resume against the job, in six parts.',
  'resume-manager': 'Every tailored version, and which one you sent.',
  'job-search-organizer': 'Jobs, people and companies, with a response rate.',
}

const extras = [
  {
    icon: FileText,
    title: 'A resume library.',
    body: 'Every tailored version in one place. Star the ones you use most and attach the exact PDF to each job.',
  },
  {
    icon: Lock,
    title: 'Private by default.',
    body: 'Your log is tied to your Google sign-in. Nobody else can see it, and nothing is sold.',
  },
]

/** Which step block is currently in the middle of the viewport. */
function useActiveStep(count: number) {
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const [active, setActive] = useState(0)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    refs.current.slice(0, count).forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [count])
  return { refs, active }
}

export default function Home() {
  const { refs, active } = useActiveStep(steps.length)

  return (
    <div>
      {/* ───────── Hero ───────── */}
      <section className="hero-wash">
        <div className="mx-auto max-w-[1200px] px-5 pt-20 text-center md:px-8 md:pt-28">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Pill href={extensionUrl}>Free job application tracker &amp; ATS resume checker for Chrome</Pill>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="display mx-auto mt-6 max-w-4xl text-[2.6rem] sm:text-6xl lg:text-[4.4rem]"
          >
            Every job you apply to, remembered.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted-foreground mx-auto mt-5 max-w-xl text-lg leading-relaxed"
          >
            ResumeLog is a free job tracker for Chrome. It saves jobs from LinkedIn, Indeed, Glassdoor and more in one click, checks your resume
            against each one with an ATS scan, and tells you when it’s time to follow up.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 flex flex-wrap justify-center gap-2.5"
          >
            <a href={dashboardUrl} className="btn-outline btn-lg">
              Open dashboard
            </a>
            <a href={extensionUrl} target="_blank" rel="noopener noreferrer" className="btn-solid btn-lg">
              Add to Chrome, it’s free
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-16 max-w-[1080px] pb-16 md:mt-20 md:pb-24"
          >
            <ScreenshotFrame {...screens.dashboard} eager className="md:mr-[12%]" />
            <ScreenshotFrame
              {...screens.extensionSaved}
              variant="panel"
              eager
              className="absolute right-0 bottom-6 w-[30%] max-w-[250px] md:bottom-10"
            />
          </motion.div>
        </div>
      </section>

      {/* ───────── Capability strip ───────── */}
      <Section inner="grid grid-cols-2 md:grid-cols-4">
        {strip.map((item, i) => (
          <div
            key={item.text}
            className={`border-line flex flex-col gap-3 p-6 md:p-8 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} ${i === 1 ? 'md:border-r' : ''}`}
          >
            <item.icon size={18} strokeWidth={1.75} className="text-muted-foreground" />
            <span className="text-[15px] leading-snug font-medium">{item.text}</span>
          </div>
        ))}
      </Section>

      {/* ───────── Intro ───────── */}
      <Section inner="grid lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="border-line border-b px-6 py-16 md:px-14 md:py-24 lg:border-r lg:border-b-0">
          <Label>How it works</Label>
          <Lede
            className="mt-5 max-w-xl text-[1.6rem] sm:text-[2.6rem]"
            lead="Your whole job search, in one place."
            tail="Save it from the job board, tailor your resume for it, and follow up before it goes cold."
          />
        </Reveal>
        <CaptureFlow className="min-h-[340px]" />
      </Section>

      {/* ───────── Four steps with a sticky index ───────── */}
      <Section inner="md:grid md:grid-cols-[240px_1fr]">
        <aside className="border-line hidden md:block md:border-r">
          <ol className="sticky top-14 flex flex-col gap-0.5 px-8 py-12">
            {steps.map((step, i) => (
              <li key={step.id}>
                <a
                  href={`#${step.id}`}
                  className={`relative block py-1.5 text-[15px] transition-colors ${
                    active === i ? 'text-foreground font-medium' : 'text-subtle hover:text-muted-foreground'
                  }`}
                >
                  {active === i && <span className="bg-foreground absolute top-1.5 bottom-1.5 -left-8 w-px" />}
                  {step.name}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div>
          {steps.map((step, i) => (
            <div
              key={step.id}
              id={step.id}
              ref={(el) => {
                refs.current[i] = el
              }}
              data-index={i}
              className={`scroll-mt-14 ${i > 0 ? 'border-line border-t' : ''}`}
            >
              <Reveal className="px-6 pt-14 pb-10 md:px-10 md:pt-16">
                {step.label && <Label>{step.label}</Label>}
                <Lede className={`max-w-xl text-[1.35rem] sm:text-2xl ${step.label ? 'mt-3' : ''}`} lead={step.lead} tail={step.tail} />
              </Reveal>
              <Reveal>{step.visual}</Reveal>
            </div>
          ))}
        </div>
      </Section>

      {/* ───────── Extras bento ───────── */}
      <Section inner="grid md:grid-cols-2">
        {bento.map((cell, i) => (
          <div
            key={cell.title}
            className={`border-line flex flex-col ${i % 2 === 0 ? 'md:border-r' : ''} ${i < bento.length - 1 ? 'border-b' : ''} ${i === bento.length - 2 ? 'md:border-b-0' : ''}`}
          >
            <Reveal className="p-8 md:p-10">
              {cell.label && <Label>{cell.label}</Label>}
              <p className={`lede max-w-md text-lg ${cell.label ? 'mt-3' : ''}`}>
                {cell.title} <span className="tail">{cell.body}</span>
              </p>
            </Reveal>
            <div className="mt-auto">{cell.visual}</div>
          </div>
        ))}
      </Section>

      <Section inner="grid md:grid-cols-2">
        {extras.map((extra, i) => (
          <Reveal key={extra.title} className={`border-line p-8 md:p-10 ${i === 0 ? 'border-b md:border-r md:border-b-0' : ''}`}>
            <extra.icon size={18} strokeWidth={1.75} className="text-muted-foreground" />
            <p className="lede mt-4 max-w-md text-lg">
              {extra.title} <span className="tail">{extra.body}</span>
            </p>
          </Reveal>
        ))}
      </Section>

      {/* ───────── Use cases (internal links to the intent pages) ───────── */}
      <Section inner="grid sm:grid-cols-2 lg:grid-cols-3">
        {landingPages.map((p, i) => (
          <Link
            key={p.slug}
            to={`/${p.slug}`}
            className={`border-line group hover:bg-panel flex flex-col gap-2 p-8 transition-colors ${i < landingPages.length - 1 ? 'border-b' : ''} ${i >= landingPages.length - 3 ? 'lg:border-b-0' : ''} ${i >= landingPages.length - 2 ? 'sm:border-b-0' : ''} ${i % 2 === 0 ? 'sm:border-r' : ''} ${i % 3 !== 2 ? 'lg:border-r' : 'lg:border-r-0'}`}
          >
            <h2 className="flex items-center gap-1 text-[15px] font-medium">
              {p.name}
              <ArrowRight size={14} className="text-subtle transition-transform group-hover:translate-x-0.5" />
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">{useCases[p.slug]}</p>
          </Link>
        ))}
      </Section>

      <FaqSection faqs={homeFaqs} lead="What is ResumeLog?" tail="The short answers." />

      {/* ───────── Closing CTA ───────── */}
      <Section inner="px-6 py-24 text-center md:py-32">
        <Reveal>
          <h2 className="display mx-auto max-w-2xl text-4xl sm:text-5xl">Start free. Upgrade when it gets busy.</h2>
          <p className="text-muted-foreground mx-auto mt-5 max-w-lg leading-relaxed">
            Saving, the resume editor and five ATS scans a day are free. Pro is {proPrice()} a month (or {proYearlyPrice()} a year) for unlimited scans,
            every fix, scan history and follow-up reminders.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <Link
              to="/pricing#compare"
              className="btn-outline btn-lg"
            >
              Compare plans
            </Link>
            <a href={extensionUrl} target="_blank" rel="noopener noreferrer" className="btn-solid btn-lg">
              Add to Chrome
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </Section>
    </div>
  )
}
