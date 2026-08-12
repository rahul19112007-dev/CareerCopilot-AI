import {
  ArrowRight,
  BrainCircuit,
  Sparkles,
  ShieldCheck,
  Target,
  FileText,
  BriefcaseBusiness,
  ScanSearch,
  Bot,
  Code2,
  Database,
  Cpu,
  Zap,
  Layers3,
  ChevronRight,
  FilePenLine,
  GraduationCap,
} from "lucide-react";

import DashboardLayout from "../components/layout/DashboardLayout";

export default function Dashboard() {
  return (
    <DashboardLayout fullWidth>
      <div className="relative min-h-full overflow-hidden bg-black text-white">

        {/* =====================================================
            BACKGROUND
        ===================================================== */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">

          <div
            className="
              absolute -top-48 left-1/2
              h-[500px] w-[500px]
              -translate-x-1/2
              rounded-full
              bg-indigo-600/10
              blur-[140px]
              animate-pulse
            "
          />

          <div
            className="
              absolute top-[35%] -left-48
              h-[420px] w-[420px]
              rounded-full
              bg-violet-600/10
              blur-[130px]
            "
          />

          <div
            className="
              absolute top-[60%] -right-48
              h-[420px] w-[420px]
              rounded-full
              bg-cyan-500/5
              blur-[130px]
            "
          />

          <div
            className="
              absolute inset-0 opacity-[0.035]
              [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)]
              [background-size:60px_60px]
            "
          />

        </div>

        <div className="relative z-10">

          {/* =====================================================
              HERO
          ===================================================== */}

          <section className="mx-auto max-w-7xl px-6 pb-24 pt-12 lg:px-10 lg:pt-20">

            <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_.85fr]">

              <div>

                <div
                  className="
                    mb-7 inline-flex items-center gap-2
                    rounded-full
                    border border-indigo-400/20
                    bg-indigo-500/10
                    px-4 py-2
                    text-sm text-indigo-200
                  "
                >
                  <Sparkles
                    size={15}
                    className="text-indigo-400"
                  />

                  <span>
                    AI-powered career intelligence platform
                  </span>
                </div>

                <h1
                  className="
                    max-w-4xl
                    text-5xl font-black
                    leading-[1.05]
                    tracking-tight
                    sm:text-6xl
                    lg:text-7xl
                  "
                >
                  Build your career

                  <span
                    className="
                      block
                      bg-gradient-to-r
                      from-indigo-400
                      via-violet-400
                      to-cyan-400
                      bg-clip-text
                      text-transparent
                    "
                  >
                    with intelligence.
                  </span>
                </h1>

                <p
                  className="
                    mt-7 max-w-2xl
                    text-lg leading-8
                    text-slate-400
                    sm:text-xl
                  "
                >
                  CareerCopilot AI is an intelligent career platform
                  designed to help transform resumes, understand
                  opportunities, prepare for interviews, and build
                  a stronger professional presence.
                </p>

                {/* =================================================
                    CTA BUTTONS
                ================================================= */}

                <div className="mt-9 flex flex-wrap gap-4">

                  {/* GET STARTED */}

                  <a
                    href="/resume-upload"
                    className="
                      group
                      inline-flex
                      items-center
                      gap-3
                      rounded-xl
                      border
                      border-indigo-400/40
                      bg-gradient-to-r
                      from-indigo-600
                      via-violet-600
                      to-indigo-600
                      px-6
                      py-3.5
                      font-semibold
                      text-white
                      shadow-[0_0_30px_rgba(99,102,241,0.20)]
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-indigo-300/60
                      hover:shadow-[0_0_45px_rgba(99,102,241,0.40)]
                    "
                  >
                    <span>Get Started</span>

                    <ArrowRight
                      size={18}
                      className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                    />
                  </a>

                  {/* EXPLORE AI */}

                  <a
                    href="/ai-chat"
                    className="
                      group
                      inline-flex
                      items-center
                      gap-3
                      rounded-xl
                      border
                      border-white/15
                      bg-white/[0.05]
                      px-6
                      py-3.5
                      font-semibold
                      text-slate-100
                      shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-cyan-400/40
                      hover:bg-cyan-500/10
                      hover:text-white
                    "
                  >
                    <Bot
                      size={18}
                      className="text-cyan-400"
                    />

                    <span>Explore AI</span>
                  </a>

                </div>

                <div
                  className="
                    mt-10
                    flex flex-wrap
                    gap-x-8 gap-y-3
                    text-sm text-slate-500
                  "
                >

                  <span className="flex items-center gap-2">
                    <ShieldCheck
                      size={16}
                      className="text-emerald-400"
                    />
                    Privacy focused
                  </span>

                  <span className="flex items-center gap-2">
                    <Zap
                      size={16}
                      className="text-yellow-400"
                    />
                    AI assisted
                  </span>

                  <span className="flex items-center gap-2">
                    <Layers3
                      size={16}
                      className="text-indigo-400"
                    />
                    Unified workspace
                  </span>

                </div>

              </div>

              {/* =================================================
                  AI CORE
              ================================================= */}

              <div className="relative flex justify-center">

                <div className="relative h-[360px] w-[360px] sm:h-[430px] sm:w-[430px]">

                  <div
                    className="
                      absolute inset-0
                      rounded-full
                      border border-indigo-500/20
                      animate-[spin_25s_linear_infinite]
                    "
                  />

                  <div
                    className="
                      absolute inset-8
                      rounded-full
                      border border-violet-500/20
                      animate-[spin_18s_linear_infinite_reverse]
                    "
                  />

                  <div
                    className="
                      absolute inset-16
                      rounded-full
                      border border-cyan-500/20
                    "
                  />

                  <div
                    className="
                      absolute left-1/2 top-1/2
                      h-52 w-52
                      -translate-x-1/2
                      -translate-y-1/2
                      rounded-full
                      bg-indigo-600/20
                      blur-[70px]
                    "
                  />

                  <div
                    className="
                      absolute left-1/2 top-1/2
                      flex h-44 w-44
                      -translate-x-1/2
                      -translate-y-1/2
                      rotate-3
                      items-center justify-center
                      rounded-[2.5rem]
                      border border-white/10
                      bg-gradient-to-br
                      from-indigo-500/20
                      via-black
                      to-violet-500/20
                      shadow-[0_0_80px_rgba(99,102,241,0.18)]
                      backdrop-blur-xl
                      transition-transform
                      duration-700
                      hover:rotate-0
                    "
                  >
                    <BrainCircuit
                      size={78}
                      strokeWidth={1.2}
                      className="text-indigo-300"
                    />
                  </div>

                  <div
                    className="
                      absolute left-4 top-1/2
                      -translate-y-1/2
                      rounded-2xl
                      border border-white/10
                      bg-white/[0.04]
                      p-4
                      backdrop-blur-xl
                      animate-bounce
                    "
                    style={{ animationDuration: "4s" }}
                  >
                    <FileText
                      size={22}
                      className="text-cyan-400"
                    />
                  </div>

                  <div
                    className="
                      absolute right-2 top-20
                      rounded-2xl
                      border border-white/10
                      bg-white/[0.04]
                      p-4
                      backdrop-blur-xl
                    "
                  >
                    <Target
                      size={22}
                      className="text-violet-400"
                    />
                  </div>

                  <div
                    className="
                      absolute bottom-10 right-12
                      rounded-2xl
                      border border-white/10
                      bg-white/[0.04]
                      p-4
                      backdrop-blur-xl
                      animate-bounce
                    "
                    style={{ animationDuration: "5s" }}
                  >
                    <BriefcaseBusiness
                      size={22}
                      className="text-indigo-400"
                    />
                  </div>

                </div>

              </div>

            </div>

          </section>

          {/* =====================================================
              ABOUT
          ===================================================== */}

          <section className="border-y border-white/[0.06] bg-white/[0.015]">

            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">

              <div className="max-w-3xl">

                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-400">
                  About the project
                </p>

                <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                  One intelligent workspace for your career.
                </h2>

                <p className="mt-6 text-lg leading-8 text-slate-400">
                  CareerCopilot AI brings multiple career-focused
                  capabilities together into one modern workspace.
                  Instead of switching between disconnected tools,
                  users can manage their career workflow through an
                  AI-assisted interface.
                </p>

              </div>

              <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                <FeatureCard
                  icon={FileText}
                  title="Resume Intelligence"
                  description="Understand and improve resume content with AI-assisted workflows."
                  iconClass="text-cyan-400"
                />

                <FeatureCard
                  icon={ScanSearch}
                  title="ATS Analysis"
                  description="Analyze resume structure and identify areas for improvement."
                  iconClass="text-indigo-400"
                />

                <FeatureCard
                  icon={BriefcaseBusiness}
                  title="Opportunity Matching"
                  description="Connect professional profiles with relevant career opportunities."
                  iconClass="text-violet-400"
                />

                <FeatureCard
                  icon={FilePenLine}
                  title="AI Writing"
                  description="Create stronger professional content using AI-assisted writing tools."
                  iconClass="text-emerald-400"
                />

                <FeatureCard
                  icon={Bot}
                  title="Career Assistant"
                  description="Interact with an AI assistant for career-related questions and guidance."
                  iconClass="text-pink-400"
                />

                <FeatureCard
                  icon={GraduationCap}
                  title="Interview Preparation"
                  description="Practice and prepare for interviews with structured AI assistance."
                  iconClass="text-yellow-400"
                />

              </div>

            </div>

          </section>

          {/* =====================================================
              WORKFLOW
          ===================================================== */}

          <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">

            <div className="text-center">

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-400">
                Workflow
              </p>

              <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
                From profile to possibility.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-slate-400">
                A simple workflow connects professional information
                with the platform's intelligent tools.
              </p>

            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">

              <WorkflowCard
                number="01"
                icon={FileText}
                title="Build your profile"
                description="Upload and organize the professional information that powers your workspace."
              />

              <WorkflowCard
                number="02"
                icon={BrainCircuit}
                title="Let AI understand"
                description="AI-assisted tools analyze your information and identify opportunities for improvement."
              />

              <WorkflowCard
                number="03"
                icon={Target}
                title="Take action"
                description="Use the platform's tools and recommendations to improve and prepare."
              />

            </div>

          </section>

          {/* =====================================================
              TECHNOLOGY
          ===================================================== */}

          <section className="border-y border-white/[0.06] bg-white/[0.015]">

            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">

              <div className="grid gap-12 lg:grid-cols-2">

                <div>

                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-400">
                    Technology
                  </p>

                  <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
                    Modern architecture.
                    <span className="block text-slate-500">
                      Intelligent experience.
                    </span>
                  </h2>

                  <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                    CareerCopilot AI combines a modern frontend,
                    API-driven backend services, persistent storage
                    and AI capabilities into one application.
                  </p>

                  <div className="mt-8">

                    <a
                      href="/settings"
                      className="
                        group
                        inline-flex
                        items-center
                        gap-2
                        text-sm
                        font-semibold
                        text-indigo-400
                        transition
                        hover:text-indigo-300
                      "
                    >
                      Explore platform settings

                      <ChevronRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </a>

                  </div>

                </div>

                <div className="grid grid-cols-2 gap-4">

                  <TechCard
                    icon={Code2}
                    name="React"
                    description="Frontend"
                  />

                  <TechCard
                    icon={Zap}
                    name="FastAPI"
                    description="Backend"
                  />

                  <TechCard
                    icon={BrainCircuit}
                    name="AI / LLM"
                    description="Intelligence"
                  />

                  <TechCard
                    icon={Database}
                    name="Database"
                    description="Persistence"
                  />

                  <TechCard
                    icon={Cpu}
                    name="Python"
                    description="AI services"
                  />

                  <TechCard
                    icon={Layers3}
                    name="API Architecture"
                    description="Integration"
                  />

                </div>

              </div>

            </div>

          </section>

          {/* =====================================================
              PRINCIPLES
          ===================================================== */}

          <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">

            <div className="grid gap-5 md:grid-cols-3">

              <Principle
                title="Clarity"
                text="Keep complex career workflows simple and understandable."
              />

              <Principle
                title="Intelligence"
                text="Use AI where it can meaningfully improve the user's workflow."
              />

              <Principle
                title="Action"
                text="Turn analysis and information into practical next steps."
              />

            </div>

          </section>

          {/* =====================================================
              FINAL CTA
          ===================================================== */}

          <section className="mx-auto max-w-5xl px-6 pb-28 text-center">

            <div
              className="
                relative overflow-hidden
                rounded-[2rem]
                border border-indigo-500/20
                bg-gradient-to-br
                from-indigo-500/10
                via-white/[0.02]
                to-violet-500/10
                px-8 py-16
                shadow-[0_0_100px_rgba(99,102,241,0.08)]
                sm:px-16
              "
            >

              <div className="relative">

                <Sparkles
                  size={30}
                  className="mx-auto text-indigo-400"
                />

                <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
                  Your career workspace,

                  <span className="block text-indigo-400">
                    powered by AI.
                  </span>
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                  Explore the tools available in CareerCopilot AI
                  and build a more intelligent career workflow.
                </p>

                {/* FINAL CTA */}

                <div className="mt-8">

                  <a
                    href="/resume-upload"
                    className="
                      group
                      inline-flex
                      items-center
                      gap-3
                      rounded-xl
                      border
                      border-indigo-400/40
                      bg-gradient-to-r
                      from-indigo-600
                      via-violet-600
                      to-indigo-600
                      px-7
                      py-3.5
                      font-semibold
                      text-white
                      shadow-[0_0_30px_rgba(99,102,241,0.20)]
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-indigo-300/60
                      hover:shadow-[0_0_50px_rgba(99,102,241,0.40)]
                    "
                  >
                    <span>Start Exploring</span>

                    <ArrowRight
                      size={18}
                      className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                    />
                  </a>

                </div>

              </div>

            </div>

          </section>

          {/* =====================================================
              FOOTER
          ===================================================== */}

          <footer className="border-t border-white/[0.06]">

            <div
              className="
                mx-auto
                flex max-w-7xl
                flex-col gap-4
                px-6 py-8
                text-sm text-slate-600
                sm:flex-row
                sm:items-center
                sm:justify-between
                lg:px-10
              "
            >

              <div className="flex items-center gap-2">

                <Sparkles
                  size={15}
                  className="text-indigo-500"
                />

                <span>
                  CareerCopilot AI
                </span>

              </div>

              <span>
                AI-powered career intelligence workspace
              </span>

            </div>

          </footer>

        </div>
      </div>
    </DashboardLayout>
  );
}

/* =============================================================
   FEATURE CARD
============================================================= */

function FeatureCard({
  icon: Icon,
  title,
  description,
  iconClass,
}) {
  return (
    <div
      className="
        group
        rounded-2xl
        border border-white/[0.07]
        bg-white/[0.025]
        p-6
        transition-all duration-300
        hover:-translate-y-1
        hover:border-white/15
        hover:bg-white/[0.045]
      "
    >
      <div
        className="
          flex h-12 w-12
          items-center justify-center
          rounded-xl
          border border-white/10
          bg-black
        "
      >
        <Icon
          size={22}
          className={iconClass}
        />
      </div>

      <h3 className="mt-5 text-lg font-semibold">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

/* =============================================================
   WORKFLOW CARD
============================================================= */

function WorkflowCard({
  number,
  icon: Icon,
  title,
  description,
}) {
  return (
    <div
      className="
        relative
        rounded-2xl
        border border-white/[0.07]
        bg-white/[0.02]
        p-7
        transition-all duration-300
        hover:-translate-y-1
        hover:border-indigo-500/30
      "
    >
      <div className="flex items-center justify-between">

        <div
          className="
            flex h-12 w-12
            items-center justify-center
            rounded-xl
            bg-indigo-500/10
            text-indigo-400
          "
        >
          <Icon size={22} />
        </div>

        <span className="text-sm font-bold text-slate-700">
          {number}
        </span>

      </div>

      <h3 className="mt-7 text-xl font-semibold">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

/* =============================================================
   TECHNOLOGY CARD
============================================================= */

function TechCard({
  icon: Icon,
  name,
  description,
}) {
  return (
    <div
      className="
        rounded-2xl
        border border-white/[0.07]
        bg-black
        p-5
        transition-all duration-300
        hover:border-indigo-500/30
        hover:bg-white/[0.025]
      "
    >
      <Icon
        size={22}
        className="text-indigo-400"
      />

      <h3 className="mt-4 font-semibold">
        {name}
      </h3>

      <p className="mt-1 text-xs text-slate-600">
        {description}
      </p>
    </div>
  );
}

/* =============================================================
   PRINCIPLE
============================================================= */

function Principle({
  title,
  text,
}) {
  return (
    <div
      className="
        rounded-2xl
        border border-white/[0.07]
        bg-white/[0.02]
        p-7
      "
    >
      <div
        className="
          mb-5 h-1 w-10
          rounded-full
          bg-gradient-to-r
          from-indigo-500
          to-violet-500
        "
      />

      <h3 className="text-xl font-semibold">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {text}
      </p>
    </div>
  );
}