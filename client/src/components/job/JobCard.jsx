import {
  Building2,
  MapPin,
  IndianRupee,
  Clock3,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  BriefcaseBusiness,
} from "lucide-react";

import Badge from "../ui/Badge";

export default function JobCard({ job }) {
  // ---------------------------------------------------------
  // Safety check
  // ---------------------------------------------------------

  if (!job) {
    return null;
  }

  // ---------------------------------------------------------
  // Normalize backend response
  //
  // Supports multiple sensible API field names so the
  // component doesn't break when the backend changes slightly.
  // ---------------------------------------------------------

  const company =
    job.company ||
    job.company_name ||
    "Company not specified";

  const title =
    job.title ||
    job.job_title ||
    job.position ||
    "Job position not specified";

  const location =
    job.location ||
    job.preferred_location ||
    "Location not specified";

  const salary =
    job.salary ||
    job.salary_range ||
    job.compensation ||
    "";

  const experience =
    job.experience ||
    job.experience_required ||
    "";

  const mode =
    job.mode ||
    job.work_mode ||
    job.job_type ||
    "";

  const description =
    job.description ||
    job.summary ||
    job.job_summary ||
    "No job description available.";

  const match = Number(
    job.match ??
      job.match_score ??
      job.match_percentage ??
      job.ai_match_score ??
      0
  );

  const requiredSkills =
    Array.isArray(job.required_skills)
      ? job.required_skills
      : Array.isArray(job.skills)
      ? job.skills
      : [];

  const matchedSkills =
    Array.isArray(job.matched_skills)
      ? job.matched_skills
      : Array.isArray(job.skills_matched)
      ? job.skills_matched
      : [];

  const missingSkills =
    Array.isArray(job.missing_skills)
      ? job.missing_skills
      : Array.isArray(job.skills_missing)
      ? job.skills_missing
      : [];

  const whyMatch =
    job.why_match ||
    job.match_reason ||
    job.ai_reason ||
    job.reason ||
    "";

  const url =
    job.url ||
    job.apply_url ||
    job.job_url ||
    job.application_url ||
    "";

  // ---------------------------------------------------------
  // Match score helpers
  // ---------------------------------------------------------

  let scoreColor =
    "text-red-600 dark:text-red-400";

  let scoreBackground =
    "bg-red-100 dark:bg-red-900/20";

  let scoreBorder =
    "border-red-200 dark:border-red-800";

  let scoreLabel = "Low Match";

  if (match >= 90) {
    scoreColor =
      "text-green-600 dark:text-green-400";

    scoreBackground =
      "bg-green-100 dark:bg-green-900/20";

    scoreBorder =
      "border-green-200 dark:border-green-800";

    scoreLabel = "Excellent Match";
  } else if (match >= 75) {
    scoreColor =
      "text-yellow-600 dark:text-yellow-400";

    scoreBackground =
      "bg-yellow-100 dark:bg-yellow-900/20";

    scoreBorder =
      "border-yellow-200 dark:border-yellow-800";

    scoreLabel = "Strong Match";
  } else if (match >= 60) {
    scoreColor =
      "text-orange-600 dark:text-orange-400";

    scoreBackground =
      "bg-orange-100 dark:bg-orange-900/20";

    scoreBorder =
      "border-orange-200 dark:border-orange-800";

    scoreLabel = "Good Potential";
  }

  // ---------------------------------------------------------
  // Prevent invalid scores from breaking the progress bar
  // ---------------------------------------------------------

  const safeMatch = Math.min(
    100,
    Math.max(0, match)
  );

  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-200
        dark:border-slate-700
        bg-white
        dark:bg-slate-900
        p-6
        md:p-7
        shadow-sm
        hover:shadow-lg
        transition-all
        duration-200
      "
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">

        {/* Job identity */}

        <div className="flex gap-4 min-w-0">

          <div
            className="
              w-14
              h-14
              rounded-2xl
              bg-indigo-100
              dark:bg-indigo-900/20
              flex
              items-center
              justify-center
              shrink-0
            "
          >
            <Building2
              size={26}
              className="text-indigo-600"
            />
          </div>

          <div className="min-w-0">

            <h3
              className="
                text-xl
                md:text-2xl
                font-bold
                text-slate-900
                dark:text-white
                break-words
              "
            >
              {title}
            </h3>

            <p className="mt-1 text-base font-medium text-slate-600 dark:text-slate-300">
              {company}
            </p>

          </div>

        </div>

        {/* ===================================================
            AI MATCH SCORE
        ==================================================== */}

        <div
          className={`
            ${scoreBackground}
            ${scoreBorder}
            border
            rounded-2xl
            px-5
            py-4
            min-w-[155px]
            text-center
            shrink-0
          `}
        >

          <div className="flex items-center justify-center gap-1.5 mb-1">

            <Sparkles
              size={15}
              className={scoreColor}
            />

            <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              AI Match
            </span>

          </div>

          <div
            className={`
              text-4xl
              font-black
              ${scoreColor}
            `}
          >
            {safeMatch}%
          </div>

          <p
            className={`
              text-xs
              font-semibold
              mt-1
              ${scoreColor}
            `}
          >
            {scoreLabel}
          </p>

        </div>

      </div>

      {/* =====================================================
          MATCH PROGRESS
      ====================================================== */}

      <div className="mt-6">

        <div className="flex justify-between items-center mb-2">

          <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Resume compatibility
          </span>

          <span className={`text-sm font-bold ${scoreColor}`}>
            {safeMatch}%
          </span>

        </div>

        <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">

          <div
            className="
              h-full
              rounded-full
              bg-indigo-600
              transition-all
              duration-700
            "
            style={{
              width: `${safeMatch}%`,
            }}
          />

        </div>

      </div>

      {/* =====================================================
          JOB INFORMATION
      ====================================================== */}

      <div className="flex flex-wrap gap-2.5 mt-6">

        {location && (
          <Badge>
            <MapPin
              size={14}
              className="mr-1.5"
            />

            {location}
          </Badge>
        )}

        {experience && (
          <Badge>
            <Clock3
              size={14}
              className="mr-1.5"
            />

            {experience}
          </Badge>
        )}

        {mode && (
          <Badge>
            <BriefcaseBusiness
              size={14}
              className="mr-1.5"
            />

            {mode}
          </Badge>
        )}

        {salary && (
          <Badge>
            <IndianRupee
              size={14}
              className="mr-1.5"
            />

            {salary}
          </Badge>
        )}

      </div>

      {/* =====================================================
          DESCRIPTION
      ====================================================== */}

      <div className="mt-7">

        <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
          Job Summary
        </h4>

        <p className="text-slate-600 dark:text-slate-300 leading-7">
          {description}
        </p>

      </div>

      {/* =====================================================
          AI MATCH ANALYSIS
      ====================================================== */}

      {whyMatch && (
        <div
          className="
            mt-6
            rounded-xl
            border
            border-indigo-100
            dark:border-indigo-900/40
            bg-indigo-50
            dark:bg-indigo-950/20
            p-5
          "
        >

          <div className="flex items-center gap-2 mb-2">

            <Sparkles
              size={18}
              className="text-indigo-600"
            />

            <h4 className="font-semibold text-slate-900 dark:text-white">
              AI Match Analysis
            </h4>

          </div>

          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
            {whyMatch}
          </p>

        </div>
      )}

      {/* =====================================================
          MATCHED SKILLS
      ====================================================== */}

      {matchedSkills.length > 0 && (
        <div className="mt-6">

          <div className="flex items-center gap-2 mb-3">

            <CheckCircle2
              size={19}
              className="text-green-600"
            />

            <h4 className="font-semibold">
              Skills You Match
            </h4>

          </div>

          <div className="flex flex-wrap gap-2">

            {matchedSkills.map(
              (skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-lg
                    bg-green-100
                    dark:bg-green-900/20
                    px-3
                    py-1.5
                    text-sm
                    font-medium
                    text-green-700
                    dark:text-green-400
                  "
                >
                  <CheckCircle2 size={14} />
                  {skill}
                </span>
              )
            )}

          </div>

        </div>
      )}

      {/* =====================================================
          REQUIRED SKILLS
      ====================================================== */}

      {requiredSkills.length > 0 && (
        <div className="mt-6">

          <h4 className="font-semibold mb-3">
            Required Skills
          </h4>

          <div className="flex flex-wrap gap-2">

            {requiredSkills.map(
              (skill, index) => (
                <Badge
                  key={`${skill}-${index}`}
                >
                  {skill}
                </Badge>
              )
            )}

          </div>

        </div>
      )}

      {/* =====================================================
          MISSING SKILLS
      ====================================================== */}

      {missingSkills.length > 0 && (
        <div
          className="
            mt-6
            rounded-xl
            border
            border-red-100
            dark:border-red-900/30
            bg-red-50
            dark:bg-red-950/20
            p-5
          "
        >

          <div className="flex items-center gap-2 mb-3">

            <AlertTriangle
              size={19}
              className="text-red-500"
            />

            <h4 className="font-semibold text-red-700 dark:text-red-400">
              Skills You Need to Improve
            </h4>

          </div>

          <div className="flex flex-wrap gap-2">

            {missingSkills.map(
              (skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="
                    rounded-lg
                    bg-red-100
                    dark:bg-red-900/20
                    px-3
                    py-1.5
                    text-sm
                    font-medium
                    text-red-700
                    dark:text-red-400
                  "
                >
                  {skill}
                </span>
              )
            )}

          </div>

        </div>
      )}

      {/* =====================================================
          FOOTER / ACTION
      ====================================================== */}

      {url && (
        <div className="mt-7 pt-6 border-t border-slate-200 dark:border-slate-700 flex justify-end">

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-700
              px-5
              py-3
              text-white
              font-semibold
              transition-colors
            "
          >
            View Job

            <ExternalLink size={17} />

          </a>

        </div>
      )}

    </div>
  );
}