import type { Metadata } from 'next'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { caseStudies } from '@/lib/caseStudies'

export const metadata: Metadata = {
  title: 'AI Workflow Supervisor — Thomas Cha',
  description:
    'Thomas Cha directed the build of a native macOS tool that manages concurrent Claude Code sessions with live status indicators, persistent state, and project organisation — no code written.',
  alternates: {
    canonical: 'https://thomascha.com/cs5',
  },
  openGraph: {
    title: 'AI Workflow Supervisor | Custom Internal Tooling, Built Without Writing Code — Thomas Cha',
    description:
      "Standard terminals couldn't handle it. Thomas Cha specced and directed an AI build of a native macOS supervisor — live session status, persistent state, project navigation. 2,300 lines, zero code written.",
    url: 'https://thomascha.com/cs5',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Built an AI Session Manager. Wrote Zero Code.',
    description:
      'Thomas Cha hit the wall managing 8 Claude sessions at once. He specced the problem, directed the build, and shipped a native macOS tool. No coding. 11 modules. Fully functional.',
    images: ['/og-default.jpg'],
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'AI Workflow Supervisor — Custom Internal Tooling Built Without Writing Code',
  description:
    'Thomas Cha identified a real bottleneck managing 6–8 concurrent Claude Code sessions, researched available tools, specced a solution, and directed a complete AI build of a native macOS desktop application. 2,300 lines of custom code across 11 modules, no code written by Thomas.',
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
  url: 'https://thomascha.com/cs5',
  mainEntityOfPage: 'https://thomascha.com/cs5',
  keywords: [
    'AI workflow management',
    'internal tooling',
    'AI implementation specialist',
    'no-code AI build',
    'Claude Code session management',
    'AI-directed development',
    'workflow friction identification',
    'custom AI tools',
    'AI productivity tools',
    'AI project management',
  ],
  about: [
    { '@type': 'Thing', name: 'AI Workflow Management' },
    { '@type': 'Thing', name: 'Internal Tooling' },
    { '@type': 'Thing', name: 'Director-Led AI Development' },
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
      name: 'AI Workflow Supervisor',
      item: 'https://thomascha.com/cs5',
    },
  ],
}

const components = [
  {
    stage: '01',
    label: 'Session Management',
    body: "Create as many sessions as needed. Each runs independently in the background, regardless of which one is visible. Click a session name to bring it forward; the others keep running. Double-click a name to rename it. When you quit, MTS counts the open sessions and asks before closing.",
  },
  {
    stage: '02',
    label: 'Status Indicators',
    body: "When Claude Code finishes in a background session, a solid orange dot appears next to that session's name. No blinking, no timers. The dot clears two seconds after switching to the session. A glance at the session list shows exactly which sessions have finished and are waiting for input. This feature doesn't exist in any other terminal tool.",
  },
  {
    stage: '03',
    label: 'Session Persistence',
    body: "When you quit MTS, each session's metadata writes to ~/.mts/sessions.json. On relaunch, the full session list comes back: names, project directories, and positions. Sessions whose processes ended on quit appear as disconnected. Click one and MTS spawns a fresh shell in the saved project directory.",
  },
  {
    stage: '04',
    label: 'Project Navigator',
    body: "The bottom of the right column scans the projects root directory and lists everything it finds. Four sort modes: A-Z, Z-A, Most Recent, Oldest. The root is pinned at the top. Right-click any project to open a new session in that directory immediately. Cmd+Up and Cmd+Down move through the list from the keyboard.",
  },
  {
    stage: '05',
    label: 'Session Grouping',
    body: "Sessions are organised under their project with collapsible headers for each group. Sessions can be reordered within their group by drag-and-drop. When you change directory in a terminal, MTS reads the new working directory and moves the session to the correct project group in real time, visible the moment the cd completes.",
  },
  {
    stage: '06',
    label: 'File Browser + Drag-and-Drop',
    body: "The left pane shows the directory tree for the active session's project. Clicking a file opens it in read-only view. The browser switches automatically when you switch sessions. Cmd+B toggles it. Drop any file or folder onto the terminal and the path is shell-escaped and inserted at the cursor, with no formatting issues.",
  },
  {
    stage: '07',
    label: 'Keyboard Navigation + Layout Persistence',
    body: "Cmd+N opens a new session in the selected project. Cmd+W closes the current session. Cmd+Left and Cmd+Right move between sessions with wraparound. Cmd+1 through Cmd+9 jump directly to a session by index. All pane dimensions save to ~/.mts/settings.json on every resize and restore on launch.",
  },
]

const archDecisions = [
  {
    title: 'Done detection',
    paragraphs: [
      "The first design used a regex to match the shell prompt character ($, %, >). It failed immediately. Claude Code uses a TUI interface with ANSI cursor-move sequences, not newlines, and the residual escape codes corrupted every pattern match. The prompt couldn't be distinguished from noise.",
      "The replacement was a three-second silence window. After output started, the session would stay \"working\" until three consecutive seconds passed with no new output. This worked in testing but wasn't stable across response timing variations. The Enter-key detection that gated the timeout introduced its own edge cases, and getting the dot behaviour consistent across session switches required several rounds of fixes.",
      "The final design doesn't use timers at all. Every Claude Code response ends with a timing string: the verb changes session to session (sauteed, cooked, etc.) but the pattern is constant: \"for Xs\" or \"for Xm Xs\". Matching that pattern in stripped PTY output detects completion reliably. No timers, no Enter-key tracking, none of the side effects. A solid orange dot appears on completion in background sessions and clears two seconds after the user switches.",
    ],
  },
  {
    title: 'Live CWD tracking',
    paragraphs: [
      "The original architecture ruled out CWD tracking. Sessions open in a project directory; that directory was meant to be fixed at creation. The reasoning was correct for the intended use pattern and wrong for actual use.",
      "In practice, users change directories in the shell before launching Claude Code. A session created in career_ai/ after a cd into a subdirectory appeared under the wrong project group, with no way to move it. The fix added a get-session-cwd IPC handler that uses lsof to read the PTY shell's actual working directory from the OS. When the detected project differs from the session's current group, the session moves in the sidebar immediately. The re-grouping is live and visible the moment the cd completes.",
    ],
  },
]

export default function CS5Page() {
  const csRag = caseStudies.find((cs) => cs.id === 'cs-rag')!
  const cs5 = caseStudies.find((cs) => cs.id === 'cs5')!
  const cs6 = caseStudies.find((cs) => cs.id === 'cs6')!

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
              Case Study 05
            </p>
            <h1
              id="cs-title"
              className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 mb-4"
            >
              AI Workflow Supervisor
            </h1>
            <p className="text-lg md:text-xl text-zinc-500 leading-relaxed mb-6">
              A custom internal tool for managing concurrent Claude Code sessions, built without
              writing a line of code
            </p>
            <div className="flex flex-wrap gap-2">
              {cs5.domains.map((d) => (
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
                Running Claude Code at any real scale means running multiple sessions at once.
                Different projects, different tasks, different states of completion. It&apos;s the
                natural working pattern for anyone using AI across more than one engagement at a
                time. The moment you have five or six sessions open, a problem emerges that
                general-purpose terminal tools weren&apos;t designed to solve.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                Each Claude Code session is isolated. You open a terminal, start a session, give it
                a task, and wait. While it works, the terminal is occupied. Running another session
                means opening another window. Checking on the first one means clicking back to it.
                With six sessions running across six projects, that&apos;s constant tab-switching
                with no visual shorthand for what&apos;s happening where. There&apos;s no indicator
                of which sessions are working and which have finished, short of clicking into each
                one.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                When Claude finishes, there&apos;s no notification. The terminal returns to a
                prompt, silently. If you&apos;ve moved on to something else, you might not notice
                for minutes. Multiply that across several sessions and the overhead becomes real.
                Sessions go unchecked, projects fall behind, and the workflow starts requiring more
                active management than the work itself.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                Session state adds another layer. Quit Terminal.app or iTerm2 and everything is
                gone. No record of what was running, what project it belonged to, or what the
                session was named. The next launch starts blank. Standard terminals solve the window
                proliferation problem adequately for most command-line work. They don&apos;t solve
                it for AI-assisted workflows where sessions need to be tracked by project, need to
                survive restarts as at least partial context, and need some visual indicator of
                status that doesn&apos;t require clicking through each window to find out.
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
              MTS is a native macOS desktop application built on Electron, xterm.js, and node-pty.
              Every session runs a real /bin/zsh pseudo-terminal with full shell support, scrollback,
              and correct cursor handling. All sessions run simultaneously in the background. The
              interface has three panes: a collapsible file browser on the left, the active terminal
              in the centre, and a right column split between the session list above and the project
              navigator below.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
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
          </section>

          {/* Recruiter bridge */}
          <div className="max-w-prose mb-14 md:mb-16 bg-zinc-50 border border-zinc-100 rounded-xl px-5 py-4 md:px-6 md:py-5">
            <p className="text-base leading-relaxed text-zinc-700">
              Many AI implementation roles describe this intake process explicitly: interview the
              team, map their workflow, find where things break down, and build or direct the
              solution. The solution might be a prompt system, an automation, or a custom internal
              tool that doesn&apos;t exist off the shelf. This case study is that same process,
              applied to a real workflow: observed directly, diagnosed precisely, specced, and
              shipped. The tool is in active daily use. The intake pattern transfers directly to any
              team.
            </p>
          </div>

          {/* Key Architectural Decision */}
          <section aria-labelledby="arch-heading" className="mb-14 md:mb-16">
            <h2
              id="arch-heading"
              className="text-xl md:text-2xl font-semibold text-zinc-800 mb-6"
            >
              Key Architectural Decisions
            </h2>

            <p className="text-base leading-relaxed text-zinc-600 max-w-prose mb-8">
              Two decisions defined how the system actually works. Neither came from upfront design.
              Both emerged from a specific failure caught during use, diagnosed precisely, and fixed
              with a minimal targeted solution.
            </p>

            <div className="max-w-prose space-y-8">
              {archDecisions.map((d) => (
                <div key={d.title}>
                  <p className="font-semibold text-zinc-900 mb-3">{d.title}</p>
                  <div className="space-y-3">
                    {d.paragraphs.map((p, i) => (
                      <p key={i} className="text-base leading-relaxed text-zinc-600">{p}</p>
                    ))}
                  </div>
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
                The process that produced MTS is what most AI implementation roles describe when
                they ask candidates to identify friction in a team&apos;s workflow. Observe how
                people actually work. Find the specific points where things slow down, break down,
                or require more active management than they should. Research what&apos;s available
                off the shelf. Define what&apos;s missing. Spec it. Direct the build. The output
                here is a native desktop application. In another engagement, it&apos;s a different
                solution type. The intake and delivery pattern doesn&apos;t change.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                The other case studies in this portfolio document AI systems built for specific
                domains: content production, job evaluation, curriculum planning, knowledge
                management. MTS extends the same methodology to a different class of output. A
                native desktop application with real session management, system-level process
                tracking, and hardware-level dependencies sits closer to the operating system than
                a web app and is less forgiving when something fails. The methodology that produced
                it is identical to what produced everything else here.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                Every architectural problem in this build was found during actual use, not
                anticipated upfront. Each one was diagnosed precisely, fixed minimally, and the
                build moved forward. That pattern — failure, diagnosis, minimum targeted solution —
                ran consistently across every component. It&apos;s the same pattern that runs
                across every case study in this portfolio, and it&apos;s what separates a delivered
                system from an abandoned prototype.
              </p>
            </div>
          </section>

          {/* Closing credential line */}
          <div className="max-w-prose mb-14 md:mb-16">
            <div className="w-8 h-0.5 bg-blue-500 mb-4" aria-hidden="true" />
            <p className="text-xl md:text-2xl font-semibold text-zinc-900 leading-snug">
              Without a background in software development and without writing a line of code, he
              observed a workflow problem, defined it precisely, and directed a complete build from
              specification through architecture, testing, failure-driven revision, and packaging.
              The result is approximately 2,300 lines of custom code across 11 modules, a feature
              set that doesn&apos;t exist in any terminal application currently shipping, and a tool
              in active daily use. The same intake process is available for your team.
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
          <Link
            href={cs6.href}
            className="group py-3 flex flex-col items-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            aria-label={`Next case study: ${cs6.title}`}
          >
            <span className="text-xs uppercase tracking-widest text-zinc-400 mb-1">Next</span>
            <span className="text-sm font-medium text-zinc-700 group-hover:text-blue-600 transition-colors duration-200">
              {cs6.number} →
            </span>
          </Link>
        </nav>

      </main>
      <Footer />
    </>
  )
}
