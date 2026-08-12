import {
  LayoutDashboard,
  Upload,
  ScanSearch,
  FilePenLine,
  FileText,
  Briefcase,
  Bot,
  GraduationCap,
  Settings,
  Sparkles,
  CheckCircle2,
  Lock,
  TrendingUp,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";

export default function Sidebar() {
  const {
    resume,
    atsResult,
    jobMatch,
  } = useResume();

  // =========================================================
  // RESUME
  // =========================================================

  const resumeUploaded = Boolean(resume);

  // =========================================================
  // ATS SCORE
  // =========================================================

  const rawAtsScore =
    atsResult?.score ??
    atsResult?.ats_score ??
    atsResult?.atsScore ??
    null;

  const atsScore = normalizeScore(rawAtsScore);

  // =========================================================
  // AI JOB MATCH SCORE
  // =========================================================
  //
  // Backend/frontend may store it as:
  //
  // jobMatch.resume_score
  // jobMatch.match_score
  // jobMatch.job_match_score
  // jobMatch.score
  // jobMatch.ai_match_score
  //
  // It may also be nested:
  //
  // jobMatch.result.resume_score
  // jobMatch.data.resume_score
  // =========================================================

  const rawJobMatchScore =
    jobMatch?.resume_score ??
    jobMatch?.match_score ??
    jobMatch?.job_match_score ??
    jobMatch?.jobMatchScore ??
    jobMatch?.ai_match_score ??
    jobMatch?.aiMatchScore ??
    jobMatch?.score ??
    jobMatch?.result?.resume_score ??
    jobMatch?.result?.match_score ??
    jobMatch?.result?.job_match_score ??
    jobMatch?.result?.score ??
    jobMatch?.data?.resume_score ??
    jobMatch?.data?.match_score ??
    jobMatch?.data?.job_match_score ??
    jobMatch?.data?.score ??
    null;

  const jobMatchScore = normalizeScore(rawJobMatchScore);

  // =========================================================
  // JOB COUNT
  // =========================================================

  const jobs =
    Array.isArray(jobMatch?.jobs)
      ? jobMatch.jobs
      : Array.isArray(jobMatch?.result?.jobs)
      ? jobMatch.result.jobs
      : Array.isArray(jobMatch?.data?.jobs)
      ? jobMatch.data.jobs
      : [];

  const jobCount = jobs.length;

  // =========================================================
  // USER
  // =========================================================

  const userName =
    resume?.full_name?.trim() ||
    resume?.name?.trim() ||
    "Guest User";

  const initials =
    userName
      .split(/\s+/)
      .filter(Boolean)
      .map((name) => name.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase() || "GU";

  // =========================================================
  // MENU
  // =========================================================

  const menus = [
    {
      title: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
      enabled: true,
    },

    {
      title: "Upload Resume",
      path: "/resume-upload",
      icon: Upload,
      enabled: true,
    },

    {
      title: "ATS Checker",
      path: "/ats-checker",
      icon: ScanSearch,
      enabled: resumeUploaded,
      badge: resumeUploaded && atsScore !== null
        ? `${atsScore}%`
        : null,
      badgeType: "ats",
    },

    {
      title: "Resume Rewrite",
      path: "/resume-rewrite",
      icon: FilePenLine,
      enabled: resumeUploaded,
    },

    {
      title: "Cover Letter",
      path: "/cover-letter",
      icon: FileText,
      enabled: resumeUploaded,
    },

    {
      title: "Job Match",
      path: "/job-match",
      icon: Briefcase,
      enabled: resumeUploaded,

      // Show AI match percentage.
      badge:
        resumeUploaded && jobMatchScore !== null
          ? `${jobMatchScore}%`
          : null,

      badgeType: "job-match",
    },

    {
      title: "AI Chat",
      path: "/ai-chat",
      icon: Bot,
      enabled: true,
    },

    {
      title: "Interview Prep",
      path: "/interview-prep",
      icon: GraduationCap,
      enabled: resumeUploaded,
    },
  ];

  // =========================================================
  // BADGE STYLE
  // =========================================================

  function getBadgeClass(type) {
    if (type === "job-match") {
      return `
        bg-cyan-100
        text-cyan-700
        dark:bg-cyan-900/30
        dark:text-cyan-300
      `;
    }

    if (type === "ats") {
      return `
        bg-indigo-100
        text-indigo-700
        dark:bg-indigo-900/30
        dark:text-indigo-300
      `;
    }

    return `
      bg-slate-100
      text-slate-700
      dark:bg-slate-800
      dark:text-slate-300
    `;
  }

  // =========================================================
  // SCORE COLOR
  // =========================================================

  function getJobScoreColor(score) {
    if (score === null) {
      return "text-slate-400";
    }

    if (score >= 90) {
      return "text-green-400";
    }

    if (score >= 75) {
      return "text-yellow-400";
    }

    if (score >= 60) {
      return "text-orange-400";
    }

    return "text-red-400";
  }

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <aside
      className="
        fixed
        left-0
        top-0
        h-screen
        w-72
        bg-white
        dark:bg-slate-950
        border-r
        border-slate-200
        dark:border-slate-800
        flex
        flex-col
        z-50
      "
    >

      {/* =====================================================
          LOGO
      ====================================================== */}

      <div
        className="
          h-20
          flex
          items-center
          px-7
          border-b
          border-slate-200
          dark:border-slate-800
        "
      >
        <div
          className="
            w-12
            h-12
            rounded-2xl
            bg-indigo-600
            flex
            items-center
            justify-center
            shadow-lg
          "
        >
          <Sparkles
            size={24}
            className="text-white"
          />
        </div>

        <div className="ml-4">
          <h2 className="text-xl font-bold">
            CareerCopilot
          </h2>

          <p className="text-xs text-slate-500">
            AI Career Platform
          </p>
        </div>
      </div>

      {/* =====================================================
          USER
      ====================================================== */}

      <div
        className="
          px-6
          py-5
          border-b
          border-slate-200
          dark:border-slate-800
        "
      >
        <div className="flex items-center gap-3">

          <div
            className="
              w-11
              h-11
              rounded-full
              bg-indigo-600
              text-white
              flex
              items-center
              justify-center
              font-bold
              shrink-0
            "
          >
            {initials}
          </div>

          <div className="min-w-0">

            <h3 className="font-semibold truncate">
              {userName}
            </h3>

            <p className="text-xs text-slate-500">
              {resumeUploaded
                ? "Resume Uploaded"
                : "No Resume"}
            </p>

          </div>
        </div>
      </div>

      {/* =====================================================
          NAVIGATION
      ====================================================== */}

      <nav
        className="
          flex-1
          overflow-y-auto
          px-5
          py-6
          space-y-2
        "
      >

        {menus.map((item) => {
          const Icon = item.icon;

          const content = (
            <>
              <Icon
                size={20}
                className="shrink-0"
              />

              <span className="flex-1">
                {item.title}
              </span>

              {!item.enabled && (
                <Lock
                  size={15}
                  className="opacity-50 shrink-0"
                />
              )}

              {item.badge !== null &&
                item.badge !== undefined && (
                  <span
                    className={`
                      text-xs
                      font-semibold
                      px-2
                      py-1
                      rounded-full
                      whitespace-nowrap
                      ${getBadgeClass(
                        item.badgeType
                      )}
                    `}
                  >
                    {item.badge}
                  </span>
                )}
            </>
          );

          // Disabled menu
          if (!item.enabled) {
            return (
              <div
                key={item.title}
                className="
                  flex
                  items-center
                  gap-4
                  px-4
                  py-3
                  rounded-xl
                  opacity-50
                  cursor-not-allowed
                "
              >
                {content}
              </div>
            );
          }

          // Active menu
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `
                  flex
                  items-center
                  gap-4
                  px-4
                  py-3
                  rounded-xl
                  transition-all
                  font-medium

                  ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "hover:bg-slate-100 dark:hover:bg-slate-800"
                  }
                `
              }
            >
              {content}
            </NavLink>
          );
        })}
      </nav>

      {/* =====================================================
          CAREER STATUS
      ====================================================== */}

      <div className="px-5">

        <div
          className="
            rounded-2xl
            bg-gradient-to-r
            from-indigo-600
            to-violet-600
            text-white
            p-5
          "
        >

          <div className="flex items-center gap-2">

            <CheckCircle2 size={18} />

            <h3 className="font-semibold">
              Career Status
            </h3>

          </div>

          <div className="mt-4 space-y-3 text-sm">

            {/* Resume */}

            <div className="flex items-center justify-between">
              <span className="text-indigo-100">
                Resume
              </span>

              <strong>
                {resumeUploaded
                  ? "Uploaded"
                  : "Pending"}
              </strong>
            </div>

            {/* ATS */}

            <div className="flex items-center justify-between">
              <span className="text-indigo-100">
                ATS Score
              </span>

              <strong>
                {atsScore !== null
                  ? `${atsScore}%`
                  : "--"}
              </strong>
            </div>

            {/* AI Match */}

            <div className="flex items-center justify-between">

              <span
                className="
                  flex
                  items-center
                  gap-1
                  text-indigo-100
                "
              >
                <TrendingUp size={14} />
                AI Match
              </span>

              <strong
                className={getJobScoreColor(
                  jobMatchScore
                )}
              >
                {jobMatchScore !== null
                  ? `${jobMatchScore}%`
                  : "--"}
              </strong>

            </div>

            {/* Jobs */}

            <div className="flex items-center justify-between">

              <span className="text-indigo-100">
                Jobs Found
              </span>

              <strong>
                {jobCount}
              </strong>

            </div>

          </div>
        </div>
      </div>

      {/* =====================================================
          SETTINGS
      ====================================================== */}

      <div
        className="
          p-5
          border-t
          border-slate-200
          dark:border-slate-800
          mt-5
        "
      >

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `
              flex
              items-center
              gap-4
              px-4
              py-3
              rounded-xl
              transition-all

              ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-slate-100 dark:hover:bg-slate-800"
              }
            `
          }
        >
          <Settings size={20} />

          <span>
            Settings
          </span>
        </NavLink>

      </div>
    </aside>
  );
}

// ============================================================
// SCORE NORMALIZER
// ============================================================
//
// Handles:
// 60
// "60"
// "60%"
// "60.5"
// "60.5%"
// ============================================================

function normalizeScore(value) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return null;
  }

  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      return null;
    }

    return Math.max(
      0,
      Math.min(100, Math.round(value))
    );
  }

  const cleaned = String(value)
    .replace("%", "")
    .trim();

  const parsed = Number(cleaned);

  if (!Number.isFinite(parsed)) {
    return null;
  }

  return Math.max(
    0,
    Math.min(100, Math.round(parsed))
  );
}