import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Brain,
  Compass,
  FileCode2,
  Lightbulb,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";

const quickWins = [
  {
    title: "Summarize a meeting recording",
    description:
      "Ask your model to produce bullet summaries, decisions, and follow-ups so nothing slips through the cracks.",
    time: "5 min",
  },
  {
    title: "Draft a first version",
    description:
      "Provide the context, goal, and target audience. Let AI create a starting point you can refine.",
    time: "3 min",
  },
  {
    title: "Turn notes into action items",
    description:
      "Paste raw notes and request prioritized tasks, owners, and deadlines.",
    time: "2 min",
  },
  {
    title: "Translate tone or style",
    description:
      "Give the original text and the voice you want. AI will transform it without losing intent.",
    time: "2 min",
  },
];

const workflowPhases = [
  {
    label: "1. Clarify the challenge",
    summary:
      "Write three bullets: context, desired outcome, and constraints. Share example inputs if you have them.",
    prompt:
      "You are my research partner. I need help with... Provide: [context], [goal], [constraints].",
  },
  {
    label: "2. Co-create a draft",
    summary:
      "Request two variations. Ask for the reasoning so you can evaluate and combine ideas.",
    prompt:
      "Generate two approaches with brief pros/cons for each. Explain the trade-offs before writing.",
  },
  {
    label: "3. Stress test the result",
    summary:
      "Have AI critique its own work. Use that feedback to tighten logic, tone, or formatting.",
    prompt:
      "Review the draft critically. List weak spots, missing data, and questions a stakeholder might ask.",
  },
  {
    label: "4. Operationalize",
    summary:
      "Translate the output into tasks, checklists, or automations you can plug into your workflow.",
    prompt:
      "Convert the final plan into a checklist with owners, timeline, and the first action to take today.",
  },
];

const promptPatterns = [
  {
    title: "Clarify Before Creating",
    description:
      "Structure the problem so AI can make strong assumptions. Provide roles, context, and desired formats upfront.",
    template:
      "You are [role]. I am working on [project]. My audience is [audience]. Produce [format] that [success criteria].",
    icon: Compass,
  },
  {
    title: "Iterate With Feedback",
    description:
      "Ask for multiple options and invite the model to reason about trade-offs. Keep a feedback loop open.",
    template:
      "Generate 2 options. For each: describe the rationale, risks, and how to adapt for [constraint].",
    icon: Workflow,
  },
  {
    title: "Go Deeper With Questions",
    description:
      "Have AI interview you or itself to uncover blind spots, missing data, and better framing.",
    template:
      "Ask me clarifying questions until you are confident you can deliver. After each question, explain why it matters.",
    icon: Brain,
  },
  {
    title: "Switch Lenses",
    description:
      "Change the role or perspective. Use AI to see how experts, customers, or skeptics might react.",
    template:
      "Act as [persona]. Evaluate this work. Highlight opportunities, risks, and the next experiment to run.",
    icon: Sparkles,
  },
];

const useCases = [
  {
    title: "Strategy & Planning",
    icon: Target,
    items: [
      "Pressure-test goals with scenario analysis",
      "Map dependencies and decision trees",
      "Outline OKRs and success metrics in minutes",
    ],
  },
  {
    title: "Research & Insight",
    icon: Search,
    items: [
      "Synthesize long articles or transcripts",
      "Extract structured data from messy sources",
      "Create briefs with citations and caveats",
    ],
  },
  {
    title: "Product & Content",
    icon: FileCode2,
    items: [
      "Draft product specs or release notes",
      "Generate UX copy with tone guards",
      "Design user journeys and onboarding flows",
    ],
  },
  {
    title: "Enablement & Ops",
    icon: ShieldCheck,
    items: [
      "Build SOPs that stay current",
      "Create training paths with quizzes",
      "Automate weekly updates and stand-ups",
    ],
  },
];

const toolkit = [
  {
    title: "Core Assistants",
    icon: Bot,
    tools: [
      {
        name: "ChatGPT / GPT-4o",
        description: "Balanced for reasoning, writing, and quick experimentation.",
        url: "https://chat.openai.com/",
      },
      {
        name: "Claude",
        description: "Great for reading long documents and structured analysis.",
        url: "https://claude.ai/",
      },
      {
        name: "Gemini",
        description: "Strong for web-connected research and Google Workspace workflows.",
        url: "https://gemini.google.com/",
      },
    ],
  },
  {
    title: "Productivity Stack",
    icon: Rocket,
    tools: [
      {
        name: "Notion AI",
        description: "Embed AI in documents, wikis, and project hubs.",
        url: "https://www.notion.so/product/ai",
      },
      {
        name: "Arc Boosts",
        description: "Automate research tabs, summaries, and follow-up tasks.",
        url: "https://arc.net/boosts",
      },
      {
        name: "Zapier AI Actions",
        description: "Trigger workflows across tools with natural language.",
        url: "https://zapier.com/ai",
      },
    ],
  },
  {
    title: "Creative Extras",
    icon: Lightbulb,
    tools: [
      {
        name: "Runway",
        description: "Generate video, storyboard ideas, and motion graphics.",
        url: "https://runwayml.com/",
      },
      {
        name: "Midjourney",
        description: "Concept imagery for decks, pitches, and campaigns.",
        url: "https://www.midjourney.com/home",
      },
      {
        name: "ElevenLabs",
        description: "Voice cloning and narration for enablement materials.",
        url: "https://elevenlabs.io/",
      },
    ],
  },
];

const faqs = [
  {
    question: "How do I evaluate AI outputs?",
    answer:
      "Use a checklist: does the answer align with your goal, cite sources, and include assumptions? Cross-check critical facts with trusted references.",
  },
  {
    question: "What about privacy and sensitive data?",
    answer:
      "Never paste confidential or regulated information into public models. Use enterprise plans with data retention controls or self-hosted models when required.",
  },
  {
    question: "How do I pick the right model?",
    answer:
      "Choose based on task type: reasoning-heavy work favors Claude or GPT-4o, long documents need higher context windows, while creative tasks benefit from multimodal models.",
  },
  {
    question: "How can teams adopt AI responsibly?",
    answer:
      "Define acceptable use, review guidelines monthly, and keep a feedback channel so employees can surface wins and edge cases.",
  },
];

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-80">
        <div className="absolute inset-x-0 top-0 mx-auto h-96 max-w-5xl rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute left-0 top-40 h-56 w-56 rounded-full bg-sky-500/30 blur-3xl" />
        <div className="absolute right-0 top-60 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <section className="relative mt-8 grid gap-10 rounded-3xl border border-white/5 bg-white/5 p-10 shadow-[0_20px_80px_rgba(12,74,110,0.3)] backdrop-blur">
        <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-sky-300/90">
          <span className="rounded-full border border-sky-300/40 bg-sky-300/10 px-3 py-1 uppercase tracking-[0.2em]">
            AI Playbook
          </span>
          <span className="flex items-center gap-2 text-slate-200">
            <Sparkles className="h-4 w-4" />
            Ship ideas in hours, not days.
          </span>
        </div>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-16">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-5xl">
              How to use AI to multiply your impact every day
            </h1>
            <p className="text-lg text-slate-300/90 sm:text-xl">
              A practical framework for finding high-leverage tasks, crafting powerful prompts, and turning AI into a trusted teammate across strategy, research, and delivery.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#starter-kit"
                className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2.5 font-semibold text-slate-950 shadow-lg shadow-sky-400/30 transition hover:shadow-xl hover:shadow-sky-400/40"
              >
                Start in 5 steps
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#prompt-gallery"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-semibold text-slate-100 transition hover:border-sky-300/60 hover:text-sky-200"
              >
                Prompt gallery
              </Link>
            </div>
          </div>
          <div className="grid gap-3">
            {["Find high-signal tasks", "Clarify constraints", "Iterate with feedback", "Operationalize learnings"].map((item) => (
              <div
                key={item}
                className="card-sheen flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200/90 transition hover:border-sky-300/40"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/15 bg-sky-300/10 text-sky-200">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="starter-kit" className="space-y-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-semibold text-slate-50">Quick wins to try today</h2>
          <p className="max-w-2xl text-base text-slate-300/90">
            Start with time-boxed experiments. Each workflow below takes only a few minutes and builds confidence in how AI augments your work.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {quickWins.map((win) => (
            <div
              key={win.title}
              className="card-sheen flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.35)] transition hover:border-sky-300/40"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-sky-200/80">
                {win.time}
                <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-2 py-1 text-[0.65rem] font-semibold text-sky-100">
                  Action
                </span>
              </div>
              <h3 className="text-xl font-semibold text-slate-50">{win.title}</h3>
              <p className="text-sm text-slate-300/90">{win.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-12 rounded-3xl border border-white/5 bg-white/5 p-10 backdrop-blur">
        <div className="space-y-3">
          <h2 className="text-3xl font-semibold text-slate-50">The 4-step collaboration loop</h2>
          <p className="max-w-3xl text-base text-slate-300/90">
            Treat AI like a teammate. Give it context, review intermediate outputs, and hold it accountable for clear reasoning.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-4">
          {workflowPhases.map((phase) => (
            <div
              key={phase.label}
              className="card-sheen flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/60 p-6"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-sky-200/70">{phase.label}</p>
              <p className="text-sm text-slate-300/90">{phase.summary}</p>
              <div className="rounded-2xl border border-sky-300/20 bg-sky-300/10 p-4 text-xs text-sky-100/90">
                <p className="font-semibold uppercase tracking-[0.25em] text-sky-200/80">Prompt</p>
                <p className="mt-2 whitespace-pre-line font-mono text-[0.7rem] leading-relaxed text-sky-50/90">
                  {phase.prompt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="prompt-gallery" className="space-y-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-semibold text-slate-50">Prompt patterns that compound</h2>
          <p className="max-w-2xl text-base text-slate-300/90">
            Use these reusable structures to keep every conversation focused. Customize the placeholders and build your own library of templates.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {promptPatterns.map((pattern) => (
            <div
              key={pattern.title}
              className="card-sheen flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6"
            >
              <pattern.icon className="h-10 w-10 text-sky-200" />
              <h3 className="text-xl font-semibold text-slate-50">{pattern.title}</h3>
              <p className="text-sm text-slate-300/90">{pattern.description}</p>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs text-slate-300/80">
                <p className="font-semibold text-sky-200/80">Template</p>
                <p className="mt-2 whitespace-pre-line font-mono text-[0.7rem] leading-relaxed text-slate-200/90">
                  {pattern.template}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-10 rounded-3xl border border-white/5 bg-white/5 p-10 backdrop-blur">
        <div className="space-y-3">
          <h2 className="text-3xl font-semibold text-slate-50">High-leverage use cases</h2>
          <p className="max-w-2xl text-base text-slate-300/90">
            Spot repetitive, information-heavy tasks with a clear success definition. AI accelerates work that is structured yet creative.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="card-sheen flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/50 p-6"
            >
              <div className="flex items-center gap-3 text-sky-200">
                <useCase.icon className="h-9 w-9" />
                <h3 className="text-xl font-semibold text-slate-50">
                  {useCase.title}
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-300/90">
                {useCase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-semibold text-slate-50">Build your AI toolkit</h2>
          <p className="max-w-2xl text-base text-slate-300/90">
            Mix general-purpose models with workflow-native tools. Document how and when to use each so teams can self-serve.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {toolkit.map((group) => (
            <div
              key={group.title}
              className="card-sheen flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-6"
            >
              <div className="flex items-center gap-3 text-sky-200">
                <group.icon className="h-9 w-9" />
                <h3 className="text-xl font-semibold text-slate-50">{group.title}</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-300/90">
                {group.tools.map((tool) => (
                  <li key={tool.name} className="flex flex-col gap-1">
                    <Link
                      href={tool.url}
                      className="font-semibold text-sky-200 transition hover:text-sky-100"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {tool.name}
                    </Link>
                    <span>{tool.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-3xl border border-white/5 bg-white/5 p-10 backdrop-blur lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-slate-50">Stay responsible</h2>
          <p className="text-base text-slate-300/90">
            Design guardrails alongside automation. Align with legal, security, and ethics partners before scaling.
          </p>
          <ul className="space-y-3 text-sm text-slate-200/90">
            <li className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-sky-200" />
              <div>
                <p className="font-semibold text-slate-100">Data handling</p>
                <p className="text-slate-300/80">Adopt a data classification rubric. Route sensitive work to private deployments.</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Brain className="h-5 w-5 text-sky-200" />
              <div>
                <p className="font-semibold text-slate-100">Human oversight</p>
                <p className="text-slate-300/80">Keep humans in the loop for irreversible decisions, legal commitments, or customer-facing messaging.</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-sky-200" />
              <div>
                <p className="font-semibold text-slate-100">Feedback loops</p>
                <p className="text-slate-300/80">Log outcomes, share wins, and review prompt libraries quarterly.</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/60 p-6">
          <h3 className="text-xl font-semibold text-slate-50">Implementation checklist</h3>
          <ul className="space-y-3 text-sm text-slate-300/90">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-300" />
              Publish an AI acceptable-use policy with examples.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-300" />
              Run a tabletop exercise covering failure modes.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-300" />
              Track ROI with saved hours, quality, and risk metrics.
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-semibold text-slate-50">FAQs</h2>
          <p className="text-base text-slate-300/90">
            Navigate the most common questions when introducing AI into your daily workflow.
          </p>
        </div>
        <div className="grid gap-4">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="card-sheen rounded-3xl border border-white/10 bg-slate-900/60 p-6"
            >
              <h3 className="text-lg font-semibold text-slate-50">{faq.question}</h3>
              <p className="mt-2 text-sm text-slate-300/90">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-sky-300/30 bg-sky-300/15 p-10 text-slate-950 shadow-[0_20px_60px_rgba(56,189,248,0.25)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-900/80">
              Next experiment
            </p>
            <h2 className="text-3xl font-semibold">Turn this playbook into action today</h2>
            <p className="max-w-xl text-base text-slate-900/80">
              Pick one workflow, capture the before/after, and share the result with your team. Create a shared prompt doc so everyone can build on the momentum.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href="https://airtable.com/ai"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-semibold text-sky-100 transition hover:bg-slate-900"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download the tracking template
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-xs text-slate-900/70">
              Includes experiment log, prompt vault, and ROI calculator.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 pt-8 text-xs text-slate-400/90 sm:flex sm:items-center sm:justify-between">
        <p>Crafted for operators making AI a daily advantage.</p>
        <div className="mt-3 flex items-center gap-4 sm:mt-0">
          <Link
            href="https://openai.com/policies/usage-policies"
            className="transition hover:text-slate-100"
            target="_blank"
            rel="noopener noreferrer"
          >
            Responsible use guidelines
          </Link>
          <Link
            href="https://vercel.com/docs"
            className="transition hover:text-slate-100"
            target="_blank"
            rel="noopener noreferrer"
          >
            Built on Next.js
          </Link>
        </div>
      </footer>
    </main>
  );
}
