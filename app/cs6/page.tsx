import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { caseStudies } from '@/lib/caseStudies'

export const metadata: Metadata = {
  title: 'AI Voice Capture System',
  description:
    'A closed-loop system that extracts writing style from edit behaviour and preserves it across sessions — without describing it in advance. 62+ sessions, 75+ signals, 20+ promoted to adopted. No code written.',
  alternates: {
    canonical: 'https://thomascha.com/cs6',
  },
  openGraph: {
    title: 'AI Voice Capture System | Style That Learns from Edits, Not Instructions — Thomas Cha',
    description:
      'Most AI-assisted writing gets less differentiated over time. This system inverts that: it reads the user\'s edits, extracts the underlying rule, tags it by context, and applies it to every draft that follows. Four components: pre-draft context filter, three-agent adversarial review, style signal extraction, tag-based ledger with tiered promotion thresholds. 62+ sessions. 75+ signals. Zero code written.',
    url: 'https://thomascha.com/cs6',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Voice Capture System | Style That Learns from Edits, Not Instructions',
    description:
      'A closed-loop voice capture system built for extended AI-assisted writing. Reads edits, extracts underlying rules, accumulates signals in a tag-based ledger, applies them contextually. 62+ sessions, 75+ signals, 3 phased out. Zero code written by Thomas Cha.',
    images: ['/og-default.jpg'],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'AI Voice Capture System — Extracting Writing Style from Edit Behaviour, Preserving It Across Sessions',
  description:
    'A closed-loop voice capture system for extended AI-assisted writing. Learns style from the user\'s own edits, accumulates signals in a tag-based ledger with tiered promotion thresholds and active phase-out logic, and applies them selectively to every subsequent draft. No code written.',
  author: {
    '@type': 'Person',
    name: 'Thomas Cha',
    url: 'https://thomascha.com',
    jobTitle: 'AI Implementation Specialist',
  },
  publisher: {
    '@type': 'Person',
    name: 'Thomas Cha',
    url: 'https://thomascha.com',
  },
  datePublished: '2026-08-03',
  dateModified: '2026-08-03',
  url: 'https://thomascha.com/cs6',
  mainEntityOfPage: 'https://thomascha.com/cs6',
  keywords: [
    'AI voice capture',
    'writing style preservation',
    'style signal extraction',
    'adversarial review',
    'context-aware drafting',
    'no-code AI systems',
    'AI implementation',
    'prompt architecture',
  ],
  about: [
    { '@type': 'Thing', name: 'AI Writing Assistance' },
    { '@type': 'Thing', name: 'Voice and Style Preservation' },
    { '@type': 'Thing', name: 'Prompt Architecture' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://thomascha.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'AI Voice Capture System',
      item: 'https://thomascha.com/cs6',
    },
  ],
}

const components = [
  {
    stage: '01',
    label: 'Pre-Draft Context Filter',
    body: 'Before any draft is written, the system reads the active exchange file to identify three things: the current topic, the profile of the person being addressed, and the conversational situation (opening, mid-round, escalation, close). It reads the full style ledger and filters for signals whose tags match all three. Only matched signals pass into the draft brief alongside the universal rules that apply in every session. A response to a knowledgeable, bad-faith opponent mid-debate gets a different signal set than an opening exchange with a genuine question. The filter makes that distinction automatically, every time.',
  },
  {
    stage: '02',
    label: 'Three-Agent Adversarial Review',
    body: 'Three subagents run in parallel. Agent 1 (Primary Drafter) writes the initial response using style rules from both the universal layer and the context-filtered signals. Agent 2 (Logic Auditor) has no subject-matter perspective. It reads the draft and evaluates logic only: invalid inferences, unsupported assertions, gaps between premise and conclusion. Agent 3 (Adversarial Reviewer) shifts its entire persona based on the topic, simulating a well-informed critic calibrated to the actual opposing tradition the response will face. The main agent receives all three outputs, resolves real logic issues, strengthens what Agent 3 flagged as vulnerable, applies a final style pass, and delivers the finished draft.',
  },
  {
    stage: '03',
    label: 'Style Signal Extraction from Edits',
    body: 'When the user pastes an edited version of a draft, the system reads the changes and extracts the underlying rule — not the surface substitution, but the principle the change demonstrates. A deleted transition phrase becomes a signal about setup sentences. A restructured closing becomes a signal about colon usage. A rewritten bullet opener becomes a signal about word order. Each extracted signal is tagged across three dimensions: the topic where it was observed, the profile of the person being addressed, and the conversational situation. A single edit session can produce multiple independent signals, each tagged to the specific context where it appeared.',
  },
  {
    stage: '04',
    label: 'The Style Ledger',
    body: 'Signals accumulate in four categories: usage and word choice, sentence-level construction patterns, tactical and rhetorical moves, and analogy repertoire. The first three categories follow a tiered promotion system — Tier 1 adopts after two observations, Tier 2 after four, Tier 3 and Tier 4 after six to eight. Analogies adopt immediately on first appearance and are tagged by topic, argument, and opponent profile. Signals confirmed across three or more distinct contexts with no clustering promote to universal and are written into the project\'s behavioral layer. Phase-out runs in both directions: disuse phases a signal out, and a signal explicitly flagged as an AI tell is removed immediately.',
  },
]

const ledgerStats = [
  { number: '62+', label: 'Logged sessions', note: 'Active production use' },
  { number: '75+', label: 'Signals in ledger', note: 'Across all four categories' },
  { number: '20+', label: 'Promoted to adopted', note: 'Written into the universal layer' },
  { number: '3', label: 'Phased out', note: 'One flagged as an AI tell' },
]

const archDecisions = [
  {
    title: 'Edit-as-data, not instruction-as-data',
    body: 'The standard approach to voice capture is to describe the voice in advance: write down your preferences and paste them in. This has a hard limit. Most style characteristics are implicit. People recognise them in their own edits, not in the abstract. A description built from memory misses patterns the writer hasn\'t consciously identified, and it often drifts from what the writer actually does. The decision here was to use edits as the primary signal source. When the user changes something in a draft, that change is ground truth about what the voice is. The system reads it, names the underlying rule, and logs it. The voice captures itself from behaviour, not from prescription.',
  },
  {
    title: 'Contextual rather than flat',
    body: 'A flat style guide applies everything everywhere. The same writer doesn\'t write the same way in every situation. The register shifts based on who is being addressed, what the topic is, and where the exchange stands. Treating all signals as universal would produce a one-dimensional voice. The tagging system preserves the context in which each signal was observed. Signals confirmed across multiple distinct contexts are elevated to universal. Signals confirmed only within one context stay contextual. The pre-draft filter applies this distinction at the point of each draft. Agent 3\'s persona changes by topic type for the same reason: a one-size adversarial reviewer produces one-size pressure. A reviewer calibrated to the actual opposing tradition produces specific, actionable critique.',
  },
  {
    title: 'Phase-out as quality control',
    body: 'Most voice systems only accumulate. This one also removes. The phase-out mechanism exists because a pattern that helped early in a project may become an AI tell by the time the project has run long enough to develop genuine habits. Signals don\'t stay in the ledger on inertia. They stay because they\'re still being reinforced. When they aren\'t, they exit. When the user identifies one as a tell, it exits faster. One signal was identified this way during active use and pulled. The ledger reflects the voice as it is now, not as it was six weeks ago.',
  },
]

export default function CS6Page() {
  const csRag = caseStudies.find((cs) => cs.id === 'cs-rag')!

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Nav />

      <main>
        <article aria-labelledby="cs-title" className="max-w-5xl mx-auto px-6 py-12 md:py-16">

          {/* Back link */}
          <Link
            href="/"
            className="inline-block py-3 mb-8 text-sm text-zinc-500 hover:text-blue-600 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            ← thomascha.com
          </Link>

          {/* Header */}
          <header className="mb-12 md:mb-16">
            <p className="text-xs font-medium uppercase tracking-widest text-zinc-400 mb-3">
              Case Study 06
            </p>
            <h1
              id="cs-title"
              className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 mb-4"
            >
              AI Voice Capture System
            </h1>
            <p className="text-lg md:text-xl text-zinc-500 leading-relaxed mb-6">
              Extracting writing style from edit behaviour and preserving it across sessions,
              without describing it in advance
            </p>
            <div className="flex flex-wrap gap-2">
              {['Voice Capture', 'Prompt Architecture', 'Workflow Automation'].map((d) => (
                <span
                  key={d}
                  className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full"
                >
                  {d}
                </span>
              ))}
            </div>
          </header>

          {/* The Problem */}
          <section aria-labelledby="problem-heading" className="mb-14 md:mb-16">
            <h2
              id="problem-heading"
              className="text-xl md:text-2xl font-semibold text-zinc-800 mb-4"
            >
              The Problem
            </h2>
            <div className="max-w-prose space-y-4">
              <p className="text-base leading-relaxed text-zinc-600">
                When you use AI for extended writing work, a specific problem compounds quietly
                over time: the AI doesn&apos;t learn from your edits.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                Session one, you fix a draft. Session two, the AI produces the same habits you
                corrected. Session twenty, you&apos;re making the same edits you made at the
                beginning. The process doesn&apos;t accumulate. The AI starts from scratch each
                time, carrying the same generic patterns, and you correct them again.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                The conventional answer is a style guide: write down your preferences, paste them
                into every session. That doesn&apos;t solve it. Most voice characteristics are
                implicit. Writers recognise their own voice in edits, not before. Asked to describe
                it in the abstract, they miss the patterns that actually define it. And a flat list
                of rules can&apos;t distinguish preferences that apply universally from preferences
                that apply only in a particular context. The same writer handles a high-stakes
                argument differently than a casual opener. A static style guide flattens that
                entirely.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                Before this system, every session started over. Style correction was a recurring
                overhead on every draft, not a one-time investment. Across dozens of exchanges in
                an extended writing project, the accumulated friction is real: not just the time
                spent correcting, but the attention cost of correcting the same things rather than
                the content.
              </p>
            </div>
          </section>

          {/* The System */}
          <section aria-labelledby="system-heading" className="mb-14 md:mb-16">
            <h2
              id="system-heading"
              className="text-xl md:text-2xl font-semibold text-zinc-800 mb-4"
            >
              The System
            </h2>
            <p className="text-base text-zinc-600 mb-6 max-w-prose">
              Three working layers sit on top of a persistent signal memory. Four named components
              in total.
            </p>

            {/* Component cards — 2×2 grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 max-w-2xl">
              {components.map((c) => (
                <div key={c.stage} className="border border-zinc-200 rounded-xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-1">
                    Component {c.stage}
                  </p>
                  <h3 className="text-base font-semibold text-zinc-800 mb-2">{c.label}</h3>
                  <p className="text-sm leading-relaxed text-zinc-600">{c.body}</p>
                </div>
              ))}
            </div>

            {/* Ledger detail */}
            <div className="max-w-prose border-l-2 border-zinc-200 pl-5 space-y-3 mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
                How signals move through the ledger
              </p>
              <p className="text-sm leading-relaxed text-zinc-600">
                Every signal starts contextual. The topic, addressee profile, and conversational
                situation it was extracted from are all part of its record. Tier 1 signals (word
                choice, basic construction) adopt after two observations. Tier 2 (heavier
                rhetorical moves) after four. Tier 3 and Tier 4 (context-dependent or high-stakes
                moves) require six to eight and phase out automatically if unreinforced.
              </p>
              <p className="text-sm leading-relaxed text-zinc-600">
                The promotion rule: a signal confirmed across three or more distinct topic or
                addressee contexts with no clustering elevates to universal and is written directly
                into the behavioral layer of the project file. It no longer needs to be filtered
                from the ledger. It applies in every session going forward. A signal confirmed only
                within one context type stays contextual and never reaches the universal layer.
              </p>
              <p className="text-sm leading-relaxed text-zinc-600">
                Analogies are tracked differently. They adopt immediately on first appearance, with
                no threshold. Each analogy is tagged by the topic it serves, the argument it
                supports, and the opponent profile it lands best against. Some have migrated into
                the universal layer because they&apos;ve proven effective across multiple distinct
                contexts. Others remain contextual, loaded only when the tags match.
              </p>
            </div>
          </section>

          {/* Recruiter bridge */}
          <div className="max-w-prose mb-14 md:mb-16 bg-zinc-50 border border-zinc-100 rounded-xl px-5 py-4 md:px-6 md:py-5">
            <p className="text-base leading-relaxed text-zinc-700">
              For an AI implementation role, the signal here isn&apos;t the feature list. It&apos;s
              the methodology: a feedback loop that compounds across sessions, where the output
              of each session becomes the input for the next system improvement.
            </p>
          </div>

          {/* Key Architectural Decision */}
          <section aria-labelledby="arch-heading" className="mb-14 md:mb-16">
            <h2
              id="arch-heading"
              className="text-xl md:text-2xl font-semibold text-zinc-800 mb-6"
            >
              Key Architectural Decision
            </h2>

            <p className="text-base leading-relaxed text-zinc-600 max-w-prose mb-8">
              Three decisions shaped the system.
            </p>

            <div className="max-w-prose space-y-8">
              {archDecisions.map((d) => (
                <div key={d.title}>
                  <p className="font-semibold text-zinc-900 mb-2">{d.title}</p>
                  <p className="text-base leading-relaxed text-zinc-600">{d.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* The So What */}
          <section aria-labelledby="sowhat-heading" className="mb-14 md:mb-16">
            <h2
              id="sowhat-heading"
              className="text-xl md:text-2xl font-semibold text-zinc-800 mb-4"
            >
              The So What
            </h2>
            <div className="max-w-prose space-y-4">
              <p className="text-base leading-relaxed text-zinc-600">
                The problem this system solves scales with use. Most AI-assisted writing gets less
                differentiated over time, not more. The same patterns resurface, the same
                corrections get made again, and the voice stays generic. This system inverts that.
                Every session where the user edits is a session where the system gets better at
                not requiring that edit next time.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                The architecture is domain-independent. The tag-based ledger, the edit-extraction
                workflow, the promotion logic, the adversarial review pattern: none of these are
                specific to any subject matter or writing type. They apply wherever voice matters
                and consistency across sessions is worth preserving. What changes is the tag
                vocabulary and the adversarial reviewer&apos;s calibration. The structure holds.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                This is not prototype data. The system has been running continuously across 62+
                logged sessions, covering 30+ tracked exchanges with diverse interlocutors across
                multiple topic categories and conversational contexts. The ledger contains 75+
                signals across all four categories. More than 20 have been promoted to adopted
                status and written into the universal layer. Three have been phased out, including
                one explicitly identified as an AI tell and removed from active use.
              </p>
            </div>
          </section>

          {/* Metrics callout */}
          <div className="max-w-2xl mb-14 md:mb-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {ledgerStats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl bg-white border border-zinc-200 p-5 text-center"
                >
                  <p className="text-2xl md:text-3xl font-bold text-blue-600 mb-1">{s.number}</p>
                  <p className="text-xs font-semibold text-zinc-900 mb-1">{s.label}</p>
                  <p className="text-xs text-zinc-500">{s.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Closing credential line */}
          <div className="max-w-prose mb-14 md:mb-16">
            <div className="w-8 h-0.5 bg-blue-500 mb-4" aria-hidden="true" />
            <p className="text-xl md:text-2xl font-semibold text-zinc-900 leading-snug">
              Without prescribing a style in advance and without writing any code, he built a
              system that captures voice from behaviour, stores it contextually, applies it
              selectively, and produces more accurate drafts with every session that follows.
              62+ sessions in production. 75+ signals tracked. The ledger improves on every
              edit.
            </p>
          </div>

        </article>

        {/* Prev/Next Navigation */}
        <nav
          aria-label="Case study navigation"
          className="max-w-5xl mx-auto px-6 border-t border-zinc-200 pt-8 mt-4 mb-12 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href={csRag.href}
            className="group py-3 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            aria-label={`Previous case study: ${csRag.title}`}
          >
            <span className="text-xs uppercase tracking-widest text-zinc-400 mb-1">Previous</span>
            <span className="text-sm font-medium text-zinc-700 group-hover:text-blue-600 transition-colors duration-200">
              ← {csRag.number}
            </span>
          </Link>
          {/* CS6 is the last case study — no Next link */}
          <div />
        </nav>

      </main>
      <Footer />
    </>
  )
}
