import { useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";

import Loading from "../components/shared/Loading";
import Error from "../components/shared/Error";

import SearchPanel from "../components/job/SearchPanel";
import ResumeSummary from "../components/job/ResumeSummary";
import AIMatchSummary from "../components/job/AIMatchSummary";
import RankedJobs from "../components/job/RankedJobs";

import { useResume } from "../context/ResumeContext";

import api from "../services/api";

export default function JobMatch() {
  const {
    resume,
    jobMatch,
    setJobMatch,
  } = useResume();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [position, setPosition] = useState("");
  const [location, setLocation] = useState("");
  const [nationality, setNationality] = useState("");
  const [experience, setExperience] = useState("Fresher");

  /*
   * Use the result already stored in ResumeContext.
   *
   * This is important because Navbar and Sidebar also
   * read jobMatch from ResumeContext.
   */
  const [result, setResult] = useState(jobMatch || null);

  /*
   * ---------------------------------------------
   * NUMBER NORMALIZER
   * ---------------------------------------------
   *
   * Handles:
   *   60
   *   "60"
   *   "60%"
   *   60.5
   */
  function normalizeScore(value) {
    if (value === null || value === undefined) {
      return null;
    }

    if (typeof value === "number") {
      if (Number.isNaN(value)) {
        return null;
      }

      return Math.max(0, Math.min(100, value));
    }

    if (typeof value === "string") {
      const cleaned = value
        .replace("%", "")
        .trim();

      const parsed = Number(cleaned);

      if (Number.isNaN(parsed)) {
        return null;
      }

      return Math.max(0, Math.min(100, parsed));
    }

    return null;
  }

  /*
   * ---------------------------------------------
   * FIND THE REAL AI MATCH SCORE
   * ---------------------------------------------
   *
   * Different backend versions may return:
   *
   * match_score
   * job_match_score
   * overall_match_score
   * ai_match_score
   * score
   * resume_score
   *
   * We check them in the correct priority order.
   */
  function getMatchScore(data) {
    const possibleScores = [
      data?.match_score,
      data?.job_match_score,
      data?.overall_match_score,
      data?.ai_match_score,
      data?.resume_match_score,
      data?.score,
      data?.resume_score,
    ];

    for (const value of possibleScores) {
      const score = normalizeScore(value);

      if (score !== null) {
        return score;
      }
    }

    /*
     * Sometimes the backend may put the score
     * inside an object.
     */
    const nestedScores = [
      data?.match?.score,
      data?.job_match?.score,
      data?.analysis?.match_score,
      data?.analysis?.score,
      data?.result?.match_score,
      data?.result?.score,
    ];

    for (const value of nestedScores) {
      const score = normalizeScore(value);

      if (score !== null) {
        return score;
      }
    }

    return null;
  }

  /*
   * ---------------------------------------------
   * GET AI SUMMARY
   * ---------------------------------------------
   */
  function getAISummary(data) {
    return (
      data?.ai_summary ||
      data?.job_match_summary ||
      data?.match_summary ||
      data?.summary ||
      data?.analysis?.summary ||
      ""
    );
  }

  /*
   * ---------------------------------------------
   * GET TOP RECOMMENDATION
   * ---------------------------------------------
   */
  function getTopRecommendation(data) {
    return (
      data?.top_recommendation ||
      data?.top_job ||
      data?.recommended_job ||
      data?.top_ai_recommendation ||
      null
    );
  }

  /*
   * ---------------------------------------------
   * FIND REAL JOB MATCHES
   * ---------------------------------------------
   */
  async function findJobs() {
    if (!resume) {
      setError("Please upload your resume first.");
      return;
    }

    /*
     * Get the actual extracted resume text.
     */
    const resumeText =
      resume.raw_text ||
      resume.preview ||
      resume.text ||
      "";

    if (!resumeText.trim()) {
      setError(
        "Resume text is unavailable. Please upload your resume again."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      /*
       * Remove previous result while a new AI analysis
       * is being generated.
       */
      setResult(null);

      /*
       * -----------------------------------------
       * CALL BACKEND
       * -----------------------------------------
       */
      const response = await api.post("/job-match/", {
        resume: resumeText,

        desired_position:
          position.trim(),

        preferred_location:
          location.trim(),

        nationality:
          nationality.trim(),

        experience,
      });

      const data = response?.data;

      console.log(
        "CareerCopilot Job Match response:",
        data
      );

      if (!data) {
        throw new Error(
          "Job Match backend returned an empty response."
        );
      }

      /*
       * -----------------------------------------
       * REAL AI MATCH SCORE
       * -----------------------------------------
       */
      const matchScore =
        getMatchScore(data);

      /*
       * -----------------------------------------
       * REAL JOBS
       * -----------------------------------------
       */
      const jobs =
        Array.isArray(data.jobs)
          ? data.jobs
          : Array.isArray(data.recommended_jobs)
          ? data.recommended_jobs
          : Array.isArray(data.matches)
          ? data.matches
          : [];

      /*
       * -----------------------------------------
       * NORMALIZED RESULT
       * -----------------------------------------
       */
      const normalizedResult = {
        resume_name:
          data.resume_name ||
          resume.file_name ||
          "Uploaded Resume",

        full_name:
          data.full_name ||
          resume.full_name ||
          "",

        education:
          data.education ||
          resume.education ||
          "",

        skills:
          Array.isArray(data.skills)
            ? data.skills
            : Array.isArray(resume.skills)
            ? resume.skills
            : [],

        /*
         * THIS IS THE IMPORTANT FIX.
         *
         * Navbar and Sidebar will use this value.
         *
         * Example:
         *
         * backend:
         * {
         *   "match_score": 60
         * }
         *
         * becomes:
         *
         * {
         *   "match_score": 60
         * }
         */
        match_score: matchScore,

        /*
         * Keep resume_score too for compatibility
         * with existing AIMatchSummary code.
         */
        resume_score: matchScore,

        /*
         * AI-generated summary.
         */
        ai_summary:
          getAISummary(data),

        /*
         * AI top recommendation.
         */
        top_recommendation:
          getTopRecommendation(data),

        /*
         * Skills missing from the actual analysis.
         */
        missing_skills:
          Array.isArray(data.missing_skills)
            ? data.missing_skills
            : Array.isArray(data.skills_gap)
            ? data.skills_gap
            : [],

        /*
         * AI gap analysis.
         */
        gap_analysis:
          Array.isArray(data.gap_analysis)
            ? data.gap_analysis
            : Array.isArray(data.improvement_suggestions)
            ? data.improvement_suggestions
            : [],

        /*
         * REAL backend jobs.
         */
        jobs,
      };

      /*
       * -----------------------------------------
       * IMPORTANT VALIDATION
       * -----------------------------------------
       */

      if (normalizedResult.match_score === null) {
        console.warn(
          "Job Match backend did not return a recognizable match score.",
          data
        );
      }

      /*
       * -----------------------------------------
       * UPDATE LOCAL COMPONENT
       * -----------------------------------------
       */
      setResult(normalizedResult);

      /*
       * -----------------------------------------
       * UPDATE GLOBAL CONTEXT
       * -----------------------------------------
       *
       * Navbar.jsx and Sidebar.jsx read jobMatch
       * from ResumeContext.
       *
       * Without this, they continue showing:
       *
       * 0
       * 0%
       *
       * even though JobMatch page has the real score.
       */
      if (typeof setJobMatch === "function") {
        setJobMatch(normalizedResult);
      }

      /*
       * -----------------------------------------
       * NO JOBS
       * -----------------------------------------
       */
      if (jobs.length === 0) {
        setError(
          "The AI analysis completed, but no matching jobs were returned. Try another position or location."
        );
      }
    } catch (err) {
      console.error(
        "Job Match request failed:",
        err
      );

      /*
       * NEVER generate fake/demo data.
       */
      setResult(null);

      const backendMessage =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message;

      if (
        err?.response?.status === 404
      ) {
        setError(
          "Job Match API endpoint was not found. Check the FastAPI route."
        );
      } else if (
        err?.response?.status === 422
      ) {
        setError(
          backendMessage ||
            "The Job Match request contains invalid data."
        );
      } else if (
        err?.response?.status >= 500
      ) {
        setError(
          backendMessage ||
            "The AI Job Match service returned a server error. Check the backend terminal."
        );
      } else if (!err?.response) {
        setError(
          "Unable to connect to the Job Match backend. Make sure FastAPI is running."
        );
      } else {
        setError(
          backendMessage ||
            "Unable to generate real AI job matches."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  /*
   * ---------------------------------------------
   * LOADING
   * ---------------------------------------------
   */
  if (loading) {
    return (
      <DashboardLayout>
        <Loading />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* =====================================
            HEADER
        ====================================== */}

        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            AI Job Match
          </h1>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Discover jobs matched to your actual resume using AI.
          </p>
        </div>

        {/* =====================================
            SEARCH
        ====================================== */}

        <SearchPanel
          position={position}
          setPosition={setPosition}
          location={location}
          setLocation={setLocation}
          nationality={nationality}
          setNationality={setNationality}
          experience={experience}
          setExperience={setExperience}
          onSearch={findJobs}
        />

        {/* =====================================
            ERROR / NOTICE
        ====================================== */}

        {error && (
          <Error
            title="Job Match"
            message={error}
          />
        )}

        {/* =====================================
            NO RESUME
        ====================================== */}

        {!resume && (
          <Card className="p-10 text-center">

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Upload Resume First
            </h2>

            <p className="mt-3 text-slate-500 dark:text-slate-400">
              Upload your resume from the Resume Upload page
              to unlock personalized AI Job Match.
            </p>

          </Card>
        )}

        {/* =====================================
            RESUME READY
        ====================================== */}

        {resume && !result && !error && (
          <Card className="p-10 text-center">

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Ready to Find Your Matches
            </h2>

            <p className="mt-3 text-slate-500 dark:text-slate-400">
              CareerCopilot AI will analyze your resume,
              calculate your job-match percentage, identify
              skill gaps, and rank suitable jobs.
            </p>

          </Card>
        )}

        {/* =====================================
            RESUME SUMMARY
        ====================================== */}

        {resume && result && (
          <ResumeSummary
            resumeName={
              result.resume_name
            }
            fullName={
              result.full_name
            }
            education={
              result.education
            }
            skills={
              result.skills
            }
          />
        )}

        {/* =====================================
            AI MATCH SUMMARY
        ====================================== */}

        {result && (
          <AIMatchSummary
            score={
              result.match_score
            }

            summary={
              result.ai_summary
            }

            topRecommendation={
              result.top_recommendation
            }

            missingSkills={
              result.missing_skills
            }

            gapAnalysis={
              result.gap_analysis
            }
          />
        )}

        {/* =====================================
            RANKED JOBS
        ====================================== */}

        {result &&
          result.jobs &&
          result.jobs.length > 0 && (
            <RankedJobs
              jobs={result.jobs}
            />
          )}

        {/* =====================================
            NO JOBS
        ====================================== */}

        {result &&
          result.jobs &&
          result.jobs.length === 0 &&
          !error && (
            <Card className="p-10 text-center">

              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                No Matching Jobs Found
              </h2>

              <p className="mt-2 text-slate-500 dark:text-slate-400">
                Try another position, location, or
                experience level.
              </p>

            </Card>
          )}

      </div>
    </DashboardLayout>
  );
}