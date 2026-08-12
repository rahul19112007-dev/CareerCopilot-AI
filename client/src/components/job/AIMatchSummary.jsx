import {
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Brain,
  CheckCircle2,
  BriefcaseBusiness,
  Target,
} from "lucide-react";

import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function AIMatchSummary({
  score = null,
  summary = "",
  topRecommendation = null,
  missingSkills = [],
  gapAnalysis = [],
}) {
  /*
   * ==========================================
   * SCORE CONFIGURATION
   * ==========================================
   */

  const validScore =
    typeof score === "number" &&
    Number.isFinite(score)
      ? Math.max(0, Math.min(100, score))
      : null;

  let scoreColor = "text-slate-500";
  let scoreBg =
    "bg-slate-100 dark:bg-slate-800";
  let scoreText = "Not available";

  if (validScore !== null) {
    if (validScore >= 90) {
      scoreColor = "text-green-600";
      scoreBg =
        "bg-green-100 dark:bg-green-900/20";
      scoreText = "Excellent Match";
    } else if (validScore >= 75) {
      scoreColor = "text-yellow-600";
      scoreBg =
        "bg-yellow-100 dark:bg-yellow-900/20";
      scoreText = "Good Match";
    } else if (validScore >= 60) {
      scoreColor = "text-orange-600";
      scoreBg =
        "bg-orange-100 dark:bg-orange-900/20";
      scoreText = "Average Match";
    } else {
      scoreColor = "text-red-600";
      scoreBg =
        "bg-red-100 dark:bg-red-900/20";
      scoreText =
        "Needs Significant Improvement";
    }
  }

  /*
   * ==========================================
   * TOP JOB NORMALIZATION
   * ==========================================
   *
   * Supports:
   *
   * {
   *   title: "...",
   *   company: "...",
   *   match: 92
   * }
   *
   * or
   *
   * {
   *   job_title: "...",
   *   company_name: "...",
   *   match_percentage: 92
   * }
   */

  const topJob =
    topRecommendation &&
    typeof topRecommendation === "object"
      ? topRecommendation
      : null;

  const topJobTitle =
    topJob?.title ||
    topJob?.job_title ||
    topJob?.position ||
    "";

  const topJobCompany =
    topJob?.company ||
    topJob?.company_name ||
    "";

  const topJobLocation =
    topJob?.location ||
    "";

  const topJobMatch =
    typeof topJob?.match === "number"
      ? topJob.match
      : typeof topJob?.match_percentage === "number"
      ? topJob.match_percentage
      : null;

  const topJobDescription =
    topJob?.description ||
    topJob?.reason ||
    topJob?.why_match ||
    "";

  /*
   * ==========================================
   * SAFE ARRAYS
   * ==========================================
   */

  const safeMissingSkills =
    Array.isArray(missingSkills)
      ? missingSkills
      : [];

  const safeGapAnalysis =
    Array.isArray(gapAnalysis)
      ? gapAnalysis
      : [];

  /*
   * ==========================================
   * RENDER
   * ==========================================
   */

  return (
    <Card className="p-6">

      {/* =====================================
          HEADER
      ====================================== */}

      <div className="flex items-center gap-3 mb-7">

        <div className="w-11 h-11 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
          <Sparkles
            size={24}
            className="text-indigo-600"
          />
        </div>

        <div>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            AI Resume Match Summary
          </h2>

          <p className="text-slate-500 dark:text-slate-400 mt-1">
            CareerCopilot AI analyzed your resume against the
            available job opportunities.
          </p>

        </div>

      </div>

      {/* =====================================
          TOP METRICS
      ====================================== */}

      <div className="grid lg:grid-cols-3 gap-6">

        {/* ===================================
            MATCH SCORE
        ==================================== */}

        <div
          className={`rounded-2xl p-6 ${scoreBg}`}
        >

          <div className="flex items-center gap-2 mb-3">

            <TrendingUp
              size={22}
              className={scoreColor}
            />

            <h3 className="font-semibold text-slate-800 dark:text-slate-200">
              Resume Match Score
            </h3>

          </div>

          {validScore !== null ? (
            <>
              <h1
                className={`text-5xl font-bold ${scoreColor}`}
              >
                {Math.round(validScore)}%
              </h1>

              <p className="mt-3 text-slate-600 dark:text-slate-300">
                {scoreText}
              </p>
            </>
          ) : (
            <>
              <h1 className="text-4xl font-bold text-slate-400">
                —
              </h1>

              <p className="mt-3 text-slate-500 dark:text-slate-400">
                Match score unavailable
              </p>
            </>
          )}

        </div>

        {/* ===================================
            MISSING SKILLS
        ==================================== */}

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6">

          <div className="flex items-center gap-2 mb-4">

            <AlertTriangle
              size={22}
              className="text-red-500"
            />

            <h3 className="font-semibold text-slate-900 dark:text-white">
              Missing Skills
            </h3>

          </div>

          {safeMissingSkills.length > 0 ? (

            <div className="flex flex-wrap gap-2">

              {safeMissingSkills.map(
                (skill, index) => (
                  <Badge
                    key={`${skill}-${index}`}
                    variant="danger"
                  >
                    {skill}
                  </Badge>
                )
              )}

            </div>

          ) : (

            <div className="flex items-center gap-2 text-green-600">

              <CheckCircle2 size={18} />

              <span className="font-medium">
                No major skills missing.
              </span>

            </div>

          )}

        </div>

        {/* ===================================
            GAP ANALYSIS
        ==================================== */}

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6">

          <div className="flex items-center gap-2 mb-4">

            <Brain
              size={22}
              className="text-indigo-600"
            />

            <h3 className="font-semibold text-slate-900 dark:text-white">
              Gap Analysis
            </h3>

          </div>

          {safeGapAnalysis.length > 0 ? (

            <ul className="space-y-3">

              {safeGapAnalysis.map(
                (item, index) => (

                  <li
                    key={`${item}-${index}`}
                    className="flex items-start gap-2"
                  >

                    <CheckCircle2
                      size={18}
                      className="text-green-500 mt-1 shrink-0"
                    />

                    <span className="text-slate-700 dark:text-slate-300">
                      {item}
                    </span>

                  </li>

                )
              )}

            </ul>

          ) : (

            <p className="text-slate-500 dark:text-slate-400">
              No major improvement gaps were identified.
            </p>

          )}

        </div>

      </div>

      {/* =====================================
          AI MATCH SUMMARY
      ====================================== */}

      {summary && (
        <div className="mt-8 rounded-2xl border border-indigo-100 dark:border-slate-700 bg-indigo-50 dark:bg-slate-800/70 p-6">

          <div className="flex items-center gap-2 mb-4">

            <Sparkles
              size={21}
              className="text-indigo-600"
            />

            <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
              AI Job Match Summary
            </h3>

          </div>

          <p className="leading-7 text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
            {summary}
          </p>

        </div>
      )}

      {/* =====================================
          TOP AI RECOMMENDED JOB
      ====================================== */}

      {topJob && (
        <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">

          <div className="flex items-center justify-between gap-4 mb-5">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">

                <Target
                  size={21}
                  className="text-indigo-600"
                />

              </div>

              <div>

                <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                  Top AI Recommended Job
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Best match based on your resume
                </p>

              </div>

            </div>

            {topJobMatch !== null && (
              <div className="text-right">

                <div className="text-2xl font-bold text-indigo-600">
                  {Math.round(topJobMatch)}%
                </div>

                <div className="text-xs text-slate-500">
                  Match
                </div>

              </div>
            )}

          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-5">

            <div className="flex items-start gap-4">

              <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">

                <BriefcaseBusiness
                  size={22}
                  className="text-indigo-600"
                />

              </div>

              <div className="min-w-0">

                {topJobTitle && (
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                    {topJobTitle}
                  </h4>
                )}

                {topJobCompany && (
                  <p className="mt-1 font-medium text-slate-600 dark:text-slate-300">
                    {topJobCompany}
                  </p>
                )}

                {topJobLocation && (
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {topJobLocation}
                  </p>
                )}

              </div>

            </div>

            {topJobDescription && (
              <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">
                {topJobDescription}
              </p>
            )}

          </div>

        </div>
      )}

      {/* =====================================
          FALLBACK WHEN AI SUMMARY IS EMPTY
      ====================================== */}

      {!summary &&
        !topJob &&
        validScore === null && (
          <div className="mt-8 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 text-center">

            <Sparkles
              size={28}
              className="mx-auto text-slate-400"
            />

            <p className="mt-3 text-slate-500 dark:text-slate-400">
              AI match analysis is not available yet.
            </p>

          </div>
        )}

    </Card>
  );
}