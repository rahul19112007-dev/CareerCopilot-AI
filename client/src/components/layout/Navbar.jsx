import { useMemo, useState } from "react";
import {
  Search,
  FileCheck,
  BriefcaseBusiness,
  Sparkles,
} from "lucide-react";

import { useResume } from "../../context/ResumeContext";

export default function Navbar() {
  const {
    resume,
    atsResult,
    jobMatch,
  } = useResume();

  const [search, setSearch] = useState("");

  // ---------------------------------------------
  // CURRENT DATE
  // ---------------------------------------------

  const today = useMemo(() => {
    return new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, []);

  // ---------------------------------------------
  // USER INFORMATION
  // ---------------------------------------------

  const username =
    resume?.full_name?.trim() ||
    "Guest User";

  const initials =
    username
      .split(/\s+/)
      .filter(Boolean)
      .map((name) => name[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "GU";

  // ---------------------------------------------
  // ATS SCORE
  // ---------------------------------------------

  const rawAtsScore =
    atsResult?.score ??
    atsResult?.ats_score ??
    atsResult?.atsScore ??
    null;

  const atsScore = useMemo(() => {
    if (
      rawAtsScore === null ||
      rawAtsScore === undefined ||
      rawAtsScore === ""
    ) {
      return null;
    }

    const value = Number(
      String(rawAtsScore)
        .replace("%", "")
        .trim()
    );

    if (Number.isNaN(value)) {
      return null;
    }

    return Math.max(
      0,
      Math.min(100, Math.round(value))
    );
  }, [rawAtsScore]);

  // ---------------------------------------------
  // AI JOB MATCH SCORE
  // ---------------------------------------------
  //
  // Backend / JobMatch.jsx should ideally store:
  //
  // jobMatch = {
  //   match_score: 60,
  //   jobs: [...]
  // }
  //
  // But we support several names so the navbar
  // remains compatible with your existing data.
  // ---------------------------------------------

  const rawJobMatchScore =
    jobMatch?.match_score ??
    jobMatch?.job_match_score ??
    jobMatch?.overall_match_score ??
    jobMatch?.ai_match_score ??
    jobMatch?.resume_match_score ??
    jobMatch?.resume_score ??
    jobMatch?.score ??
    jobMatch?.analysis?.match_score ??
    jobMatch?.analysis?.score ??
    jobMatch?.result?.match_score ??
    jobMatch?.result?.score ??
    null;

  const jobMatchScore = useMemo(() => {
    if (
      rawJobMatchScore === null ||
      rawJobMatchScore === undefined ||
      rawJobMatchScore === ""
    ) {
      return null;
    }

    const numericScore = Number(
      String(rawJobMatchScore)
        .replace("%", "")
        .trim()
    );

    if (Number.isNaN(numericScore)) {
      return null;
    }

    return Math.max(
      0,
      Math.min(100, Math.round(numericScore))
    );
  }, [rawJobMatchScore]);

  // ---------------------------------------------
  // NUMBER OF RECOMMENDED JOBS
  // ---------------------------------------------

  const totalJobs = useMemo(() => {
    if (Array.isArray(jobMatch?.jobs)) {
      return jobMatch.jobs.length;
    }

    if (Array.isArray(jobMatch?.recommended_jobs)) {
      return jobMatch.recommended_jobs.length;
    }

    if (Array.isArray(jobMatch?.matches)) {
      return jobMatch.matches.length;
    }

    return 0;
  }, [jobMatch]);

  // ---------------------------------------------
  // JOB MATCH LABEL
  // ---------------------------------------------

  const jobMatchLabel = useMemo(() => {
    if (jobMatchScore === null) {
      return "Not analyzed";
    }

    if (jobMatchScore >= 90) {
      return "Excellent";
    }

    if (jobMatchScore >= 75) {
      return "Strong";
    }

    if (jobMatchScore >= 60) {
      return "Good";
    }

    if (jobMatchScore >= 40) {
      return "Moderate";
    }

    return "Needs Work";
  }, [jobMatchScore]);

  // ---------------------------------------------
  // JOB MATCH COLOR
  // ---------------------------------------------

  const jobMatchColor = useMemo(() => {
    if (jobMatchScore === null) {
      return "text-slate-500";
    }

    if (jobMatchScore >= 75) {
      return "text-indigo-400";
    }

    if (jobMatchScore >= 60) {
      return "text-yellow-400";
    }

    if (jobMatchScore >= 40) {
      return "text-orange-400";
    }

    return "text-red-400";
  }, [jobMatchScore]);

  // ---------------------------------------------
  // SEARCH
  // ---------------------------------------------

  function handleSearch(event) {
    setSearch(event.target.value);
  }

  // ---------------------------------------------
  // RENDER
  // ---------------------------------------------

  return (
    <header
      className="
        sticky
        top-0
        z-40
        h-20
        border-b
        border-slate-800
        bg-slate-950
        backdrop-blur-xl
        shadow-lg
      "
    >
      <div className="h-full px-8 flex items-center justify-between">

        {/* ---------------------------------------
            LEFT
        ---------------------------------------- */}

        <div className="min-w-[260px]">
          <h1 className="text-3xl font-bold text-white">
            Welcome back 👋
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            {today}
          </p>
        </div>

        {/* ---------------------------------------
            SEARCH
        ---------------------------------------- */}

        <div className="hidden lg:flex flex-1 justify-center px-8">
          <div className="relative w-full max-w-xl">

            <Search
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search resumes, jobs, ATS..."
              className="
                w-full
                h-12
                rounded-xl
                border
                border-slate-700
                bg-slate-900
                text-white
                placeholder:text-slate-500
                pl-11
                pr-4
                outline-none
                transition
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-500/30
              "
            />

          </div>
        </div>

        {/* ---------------------------------------
            RIGHT
        ---------------------------------------- */}

        <div className="flex items-center gap-6">

          {/* Resume */}

          <div
            className="
              hidden
              xl:flex
              items-center
              gap-3
              bg-slate-900
              px-4
              py-2
              rounded-xl
              border
              border-slate-800
            "
          >
            <FileCheck
              size={18}
              className={
                resume
                  ? "text-green-400"
                  : "text-slate-500"
              }
            />

            <div>
              <p className="text-xs text-slate-400">
                Resume
              </p>

              <p className="text-sm font-semibold text-white">
                {resume
                  ? "Uploaded"
                  : "Not Uploaded"}
              </p>
            </div>
          </div>

          {/* ATS Score */}

          <div className="hidden xl:block text-center">
            <p className="text-xs text-slate-400">
              ATS Score
            </p>

            <h3 className="text-lg font-bold text-green-400">
              {atsScore !== null
                ? `${atsScore}%`
                : "--"}
            </h3>
          </div>

          {/* -----------------------------------
              AI JOB MATCH
          ------------------------------------ */}

          <div
            className="
              hidden
              xl:flex
              items-center
              gap-3
              rounded-xl
              px-4
              py-2
              bg-indigo-500/10
              border
              border-indigo-500/20
            "
          >
            <Sparkles
              size={19}
              className="text-indigo-400"
            />

            <div>
              <p className="text-xs text-slate-400">
                AI Job Match
              </p>

              <div className="flex items-center gap-2">

                <h3
                  className={`
                    text-lg
                    font-bold
                    ${jobMatchColor}
                  `}
                >
                  {jobMatchScore !== null
                    ? `${jobMatchScore}%`
                    : "--"}
                </h3>

                {jobMatchScore !== null && (
                  <span className="text-[10px] text-slate-500">
                    {jobMatchLabel}
                  </span>
                )}

              </div>
            </div>
          </div>

          {/* -----------------------------------
              NUMBER OF JOBS
          ------------------------------------ */}

          <div className="hidden xl:block text-center">

            <div className="flex items-center justify-center gap-1">
              <BriefcaseBusiness
                size={15}
                className="text-cyan-400"
              />

              <p className="text-xs text-slate-400">
                Jobs
              </p>
            </div>

            <h3 className="text-lg font-bold text-cyan-400">
              {totalJobs}
            </h3>

          </div>

          {/* Divider */}

          <div className="hidden xl:block h-10 w-px bg-slate-700" />

          {/* User */}

          <div className="flex items-center gap-3">

            <div
              className="
                w-11
                h-11
                rounded-full
                bg-indigo-600
                flex
                items-center
                justify-center
                text-white
                font-bold
                text-sm
                shadow-md
              "
            >
              {initials}
            </div>

            <div className="hidden xl:block">

              <h4 className="font-semibold text-white">
                {username}
              </h4>

              <p className="text-xs text-slate-400">
                CareerCopilot AI
              </p>

            </div>

          </div>

        </div>
      </div>
    </header>
  );
}