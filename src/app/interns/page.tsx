import type { Metadata } from 'next';
import Link from 'next/link';
import { MdArrowOutward, MdFileDownload } from 'react-icons/md';
import { INTERNS, type Intern } from '@/lib/interns';
import { SITE } from '@/lib/site';
import { PageHero, StatRow } from '@/components/common/PageHero';
import { ContactBand } from '@/components/common/ContactBand';

export const metadata: Metadata = {
  title: 'Internships',
  description:
    'Interns at OMX Lab work on real client projects. See who interned with us, what they built, and download their certificates.',
};

export default function InternsPage() {
  const weeks = INTERNS.reduce((sum, i) => sum + i.weeks, 0);
  return (
    <div className="flex flex-col w-full">
      <PageHero
        eyebrow="INTERNSHIPS"
        title="Interns who shipped real work."
        lead="Our interns build features for live client projects under a mentor, with code review on every change. Here is who interned with us, what they built, and the certificate we issued."
      >
        <StatRow
          stats={[
            { label: 'Interns', value: INTERNS.length },
            { label: 'Intern-weeks', value: weeks },
            { label: 'Live projects', value: new Set(INTERNS.map((i) => i.project.href)).size },
          ]}
        />
      </PageHero>

      <section className="w-full bg-paper-white border-b border-grid-hairline">
        <div className="max-w-[1600px] mx-auto px-space-md md:px-margin pt-space-2xl">
          <h2 className="text-headline-lg text-text-primary tracking-tight">Batch 2026</h2>
          <p className="mt-space-xs text-body-compact text-on-surface-variant max-w-2xl">
            Two B.Sc. CSIT interns from Birendra Multiple Campus built{' '}
            <Link href={`/work#${INTERNS[0].project.workSlug}`} className="underline underline-offset-4 hover:text-action-hover">
              {INTERNS[0].project.name}
            </Link>{' '}
            together, one on the frontend and one on the backend.
          </p>
          <div className="border-t border-grid-hairline mt-space-md">
            {INTERNS.map((intern, i) => (
              <InternRow key={intern.slug} intern={intern} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-studio-grey border-b border-grid-hairline">
        <div className="max-w-[1600px] mx-auto px-margin-mobile md:px-margin py-space-2xl grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
          <h2 className="lg:col-span-5 text-headline-lg-mobile md:text-headline-lg text-text-primary">Verify a certificate</h2>
          <p className="lg:col-span-7 text-body-lead text-on-surface-variant">
            Every certificate carries a number such as OMX/INT/2026/001. To confirm one is genuine, email{' '}
            <a href={`mailto:${SITE.email}?subject=Certificate%20verification`} className="text-text-primary underline underline-offset-4 hover:text-action-hover">
              {SITE.email}
            </a>{' '}
            with the number and the intern&rsquo;s name. We reply with what we issued.
          </p>
        </div>
      </section>

      <ContactBand />
    </div>
  );
}

function InternRow({ intern, index }: { intern: Intern; index: number }) {
  return (
    <article
      id={intern.slug}
      data-anim=""
      style={{ transitionDelay: `${index * 60}ms` }}
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-space-lg py-space-2xl border-b border-grid-hairline last:border-b-0"
    >
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-x-space-sm gap-y-1 text-[12px] text-text-muted mb-space-sm">
          <span>{intern.role}</span>
          <span aria-hidden="true">·</span>
          <span>{intern.mode}</span>
          <span aria-hidden="true">·</span>
          <span>{intern.weeks} weeks</span>
        </div>
        <h3 className="text-headline-lg text-text-primary font-semibold tracking-tight">{intern.name}</h3>
        <p className="mt-space-sm text-body-lead text-on-surface-variant max-w-xl">{intern.focus}</p>

        <dl className="mt-space-md grid grid-cols-[auto_1fr] gap-x-space-md gap-y-1 text-body-compact">
          <dt className="text-text-muted">Period</dt>
          <dd className="text-text-primary">
            {intern.periodAD}
            <span className="block text-[12px] text-text-muted">{intern.periodBS}</span>
          </dd>
          <dt className="text-text-muted">College</dt>
          <dd className="text-text-primary">{intern.college}</dd>
          <dt className="text-text-muted">Mentor</dt>
          <dd className="text-text-primary">{intern.mentor}</dd>
          <dt className="text-text-muted">Project</dt>
          <dd>
            <a
              href={intern.project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-text-primary underline underline-offset-4 hover:text-action-hover"
            >
              {intern.project.label}
              <MdArrowOutward aria-hidden="true" size={16} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </dd>
        </dl>
      </div>

      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-space-lg lg:pl-space-xl">
        <div>
          <h4 className="text-[12px] text-text-muted mb-space-xs">What they built</h4>
          <ul className="space-y-space-xs">
            {intern.built.map((point) => (
              <li key={point} className="text-body-compact text-text-primary flex gap-space-xs">
                <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-signal-orange" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-space-lg">
          <div>
            <h4 className="text-[12px] text-text-muted mb-space-xs">Built with</h4>
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {intern.stack.map((item) => (
                <li key={item} className="text-[12px] text-text-primary bg-surface-container px-2 py-1">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-grid-hairline pt-space-md">
            <h4 className="text-[12px] text-text-muted mb-space-xs">Certificate</h4>
            <p className="text-body-compact text-text-primary tabular-nums">{intern.certificate.number}</p>
            <p className="text-[12px] text-text-muted">Issued {intern.certificate.issued}</p>
            <a
              href={intern.certificate.file}
              download
              className="mt-space-sm inline-flex items-center gap-1 text-body-compact text-text-primary underline underline-offset-4 hover:text-action-hover"
            >
              <MdFileDownload aria-hidden="true" size={16} />
              Download certificate (PDF)
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
