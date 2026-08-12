import {
  Trophy,
  Sparkles,
  Briefcase,
  MapPin,
  Building2,
  IndianRupee,
  Clock3,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function RankedJobs({ jobs = [] }) {
  // ---------------------------------------------------------
  // Normalize AI response so the UI doesn't break if the
  // backend uses slightly different property names.
  // ---------------------------------------------------------

  const normalizedJobs = Array.isArray(jobs)
    ? jobs
        .filter(Boolean)
        .map((job, index) => ({
          ...job,

          id:
            job.id ||
            `${job.company || "company"}-${job.title || "job"}-${index}`,

          company:
            job.company ||
            job.company_name ||
            "Company not specified",

          title:
            job.title ||
            job.job_title ||
            job.position ||
            "Job position not specified",

          location:
            job.location ||
            job.preferred_location ||
            "Location not specified",

          salary:
            job.salary ||
            job.salary_range ||
            job.compensation ||
            "Not specified",

          experience:
            job.experience ||
            job.experience_required ||
            "Not specified",

          mode:
            job.mode ||
            job.work_mode ||
            job.job_type ||
            "Not specified",

          description:
            job.description ||
            job.summary ||
            job.job_summary ||
            "No job description available.",

          match: Number(
            job.match ??
              job.match_score ??
              job.match_percentage ??
              job.ai_match_score ??
              0
          ),

          required_skills:
            Array.isArray(job.required_skills)
              ? job.required_skills
              : Array.isArray(job.skills)
              ? job.skills
              : [],

          matched_skills:
            Array.isArray(job.matched_skills)
              ? job.matched_skills
              : Array.isArray(job.skills_matched)
              ? job.skills_matched
              : [],

          missing_skills:
            Array.isArray(job.missing_skills)
              ? job.missing_skills
              : Array.isArray(job.skills_missing)
              ? job.skills_missing
              : [],

          why_match:
            job.why_match ||
            job.match_reason ||
            job.ai_reason ||
            job.reason ||
            "",

          url:
            job.url ||
            job.apply_url ||
            job.job_url ||
            job.application_url ||
            null,
        }))
        .sort((a, b) => b.match - a.match)
    : [];

  // ---------------------------------------------------------
  // Empty state
  // ---------------------------------------------------------

  if (!normalizedJobs.length) {
    return (
      <Card className="p-10 text-center">
        <Briefcase
          size={60}
          className="mx-auto text-slate-400 mb-4"
        />

        <h2 className="text-2xl font-bold">
          No Jobs Found
        </h2>

        <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
          CareerCopilot AI couldn't find matching jobs for the
          current resume and search preferences. Try changing
          the desired position or location and search again.
        </p>
      </Card>
    );
  }

  // ---------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------

  function getMatchColor(score) {
    if (score >= 90) {
      return {
        text: "text-green-600 dark:text-green-400",
        bg: "bg-green-100 dark:bg-green-900/20",
        border: "border-green-200 dark:border-green-800",
      };
    }

    if (score >= 75) {
      return {
        text: "text-yellow-600 dark:text-yellow-400",
        bg: "bg-yellow-100 dark:bg-yellow-900/20",
        border: "border-yellow-200 dark:border-yellow-800",
      };
    }

    if (score >= 60) {
      return {
        text: "text-orange-600 dark:text-orange-400",
        bg: "bg-orange-100 dark:bg-orange-900/20",
        border: "border-orange-200 dark:border-orange-800",
      };
    }

    return {
      text: "text-red-600 dark:text-red-400",
      bg: "bg-red-100 dark:bg-red-900/20",
      border: "border-red-200 dark:border-red-800",
    };
  }

  function getMatchLabel(score) {
    if (score >= 90) return "Excellent Match";
    if (score >= 75) return "Strong Match";
    if (score >= 60) return "Good Potential";
    return "Low Match";
  }

  // ---------------------------------------------------------
  // Render
  // ---------------------------------------------------------

  return (
    <Card className="p-6 md:p-8 space-y-8">
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="flex items-start justify-between flex-wrap gap-5">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 dark:bg-yellow-900/20">
              <Trophy
                size={26}
                className="text-yellow-500"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                Top AI Recommended Jobs
              </h2>

              <p className="text-slate-500 dark:text-slate-400 mt-1">
                Jobs ranked using your resume, skills,
                experience and career preferences.
              </p>
            </div>
          </div>
        </div>

        {/* Number of jobs */}

        <div className="flex items-center gap-2 rounded-xl bg-indigo-100 dark:bg-slate-800 px-4 py-3">
          <Sparkles
            size={18}
            className="text-indigo-600"
          />

          <span className="font-semibold">
            {normalizedJobs.length} AI Ranked{" "}
            {normalizedJobs.length === 1
              ? "Job"
              : "Jobs"}
          </span>
        </div>
      </div>

      {/* =====================================================
          TOP RECOMMENDATION
      ====================================================== */}

      {normalizedJobs[0] && (
        <div className="rounded-2xl border-2 border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/20 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles
              size={20}
              className="text-indigo-600"
            />

            <h3 className="font-bold text-lg">
              Top AI Recommendation
            </h3>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div>
              <p className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
                #1 BEST MATCH
              </p>

              <h3 className="text-2xl font-bold">
                {normalizedJobs[0].title}
              </h3>

              <p className="mt-1 text-slate-600 dark:text-slate-300">
                {normalizedJobs[0].company}
              </p>

              <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} />
                  {normalizedJobs[0].location}
                </span>

                <span className="flex items-center gap-1.5">
                  <Clock3 size={16} />
                  {normalizedJobs[0].experience}
                </span>
              </div>
            </div>

            {/* Top match percentage */}

            <div className="text-center shrink-0">
              <div className="text-sm font-medium text-slate-500 mb-1">
                AI Match
              </div>

              <div className="text-5xl font-black text-indigo-600">
                {normalizedJobs[0].match}%
              </div>

              <div className="text-sm font-semibold text-indigo-600 mt-1">
                {getMatchLabel(normalizedJobs[0].match)}
              </div>
            </div>
          </div>

          {normalizedJobs[0].why_match && (
            <div className="mt-5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-700 p-4">
              <p className="text-sm font-semibold mb-1">
                Why AI recommends this job
              </p>

              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                {normalizedJobs[0].why_match}
              </p>
            </div>
          )}
        </div>
      )}

      {/* =====================================================
          JOB CARDS
      ====================================================== */}

      <div className="space-y-6">
        {normalizedJobs.map((job, index) => {
          const colors = getMatchColor(job.match);

          return (
            <div
              key={job.id}
              className="relative"
            >
              {/* Ranking */}

              <div className="absolute -left-3 -top-3 z-10">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full shadow-lg font-bold ${
                    index === 0
                      ? "bg-yellow-500 text-white"
                      : "bg-indigo-600 text-white"
                  }`}
                >
                  #{index + 1}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 md:p-7 shadow-sm hover:shadow-md transition-shadow">
                {/* -----------------------------------------
                    JOB HEADER
                ------------------------------------------ */}

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                      <Building2
                        size={23}
                        className="text-indigo-600"
                      />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">
                        {job.title}
                      </h3>

                      <p className="text-slate-600 dark:text-slate-300 mt-1 font-medium">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  {/* -----------------------------------------
                      MATCH SCORE
                  ------------------------------------------ */}

                  <div
                    className={`rounded-2xl border ${colors.border} ${colors.bg} px-5 py-4 min-w-[150px] text-center`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      AI Match
                    </p>

                    <p
                      className={`text-3xl font-black ${colors.text}`}
                    >
                      {job.match}%
                    </p>

                    <p
                      className={`text-xs font-semibold ${colors.text}`}
                    >
                      {getMatchLabel(job.match)}
                    </p>
                  </div>
                </div>

                {/* -----------------------------------------
                    JOB META
                ------------------------------------------ */}

                <div className="flex flex-wrap gap-3 mt-5">
                  <Badge>
                    <MapPin
                      size={14}
                      className="mr-1 inline"
                    />
                    {job.location}
                  </Badge>

                  <Badge>
                    <Clock3
                      size={14}
                      className="mr-1 inline"
                    />
                    {job.experience}
                  </Badge>

                  {job.mode !== "Not specified" && (
                    <Badge>
                      {job.mode}
                    </Badge>
                  )}

                  {job.salary !== "Not specified" && (
                    <Badge>
                      <IndianRupee
                        size={14}
                        className="mr-1 inline"
                      />
                      {job.salary}
                    </Badge>
                  )}
                </div>

                {/* -----------------------------------------
                    DESCRIPTION
                ------------------------------------------ */}

                <div className="mt-6">
                  <h4 className="font-semibold mb-2">
                    Job Summary
                  </h4>

                  <p className="text-slate-600 dark:text-slate-300 leading-7">
                    {job.description}
                  </p>
                </div>

                {/* -----------------------------------------
                    MATCHED SKILLS
                ------------------------------------------ */}

                {job.matched_skills.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-semibold mb-3">
                      Skills You Match
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {job.matched_skills.map(
                        (skill, skillIndex) => (
                          <span
                            key={`${skill}-${skillIndex}`}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-green-100 dark:bg-green-900/20 px-3 py-1.5 text-sm font-medium text-green-700 dark:text-green-400"
                          >
                            <CheckCircle2 size={14} />
                            {skill}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* -----------------------------------------
                    REQUIRED SKILLS
                ------------------------------------------ */}

                {job.required_skills.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-semibold mb-3">
                      Required Skills
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {job.required_skills.map(
                        (skill, skillIndex) => (
                          <Badge
                            key={`${skill}-${skillIndex}`}
                          >
                            {skill}
                          </Badge>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* -----------------------------------------
                    MISSING SKILLS
                ------------------------------------------ */}

                {job.missing_skills.length > 0 && (
                  <div className="mt-6 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-4">
                    <h4 className="font-semibold text-red-700 dark:text-red-400 mb-2">
                      Skills to Improve
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {job.missing_skills.map(
                        (skill, skillIndex) => (
                          <span
                            key={`${skill}-${skillIndex}`}
                            className="rounded-lg bg-red-100 dark:bg-red-900/20 px-3 py-1.5 text-sm font-medium text-red-700 dark:text-red-400"
                          >
                            {skill}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* -----------------------------------------
                    AI REASON
                ------------------------------------------ */}

                {job.why_match && (
                  <div className="mt-6 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles
                        size={17}
                        className="text-indigo-600"
                      />

                      <h4 className="font-semibold">
                        AI Match Analysis
                      </h4>
                    </div>

                    <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {job.why_match}
                    </p>
                  </div>
                )}

                {/* -----------------------------------------
                    APPLY BUTTON
                ------------------------------------------ */}

                {job.url && (
                  <div className="mt-6 flex justify-end">
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white font-semibold hover:bg-indigo-700 transition-colors"
                    >
                      View Job
                      <ExternalLink size={17} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* =====================================================
          FOOTER
      ====================================================== */}

      <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4">
        <div className="flex gap-3">
          <Sparkles
            size={20}
            className="text-indigo-600 shrink-0 mt-0.5"
          />

          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">
              CareerCopilot AI:
            </span>{" "}
            Job rankings are generated from the uploaded resume,
            extracted skills, experience, desired position and
            preferred location. Higher percentages indicate
            stronger compatibility with the candidate profile.
          </p>
        </div>
      </div>
    </Card>
  );
}