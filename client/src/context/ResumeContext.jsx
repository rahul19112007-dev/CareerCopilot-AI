import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ResumeContext = createContext();

const STORAGE_KEY = "careercopilot_data";

export function ResumeProvider({ children }) {
  // ---------------------------
  // States
  // ---------------------------

  const [resume, setResume] = useState(null);

  const [atsResult, setAtsResult] = useState(null);

  const [jobMatch, setJobMatch] = useState(null);

  const [rewrittenResume, setRewrittenResume] =
    useState("");

  const [coverLetter, setCoverLetter] =
    useState("");

  const [interviewProgress, setInterviewProgress] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  // ----------------------------------------------------
  // Load everything once
  // ----------------------------------------------------

  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_KEY);

      if (!saved) return;

      const data = JSON.parse(saved);

      setResume(data.resume || null);

      setAtsResult(data.atsResult || null);

      setJobMatch(data.jobMatch || null);

      setRewrittenResume(
        data.rewrittenResume || ""
      );

      setCoverLetter(
        data.coverLetter || ""
      );

      setInterviewProgress(
        data.interviewProgress || null
      );

    } catch (err) {
      console.error(
        "Unable to restore CareerCopilot data",
        err
      );
    }
  }, []);

  // ----------------------------------------------------
  // Save everything together
  // ----------------------------------------------------

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        resume,
        atsResult,
        jobMatch,
        rewrittenResume,
        coverLetter,
        interviewProgress,
      })
    );
  }, [
    resume,
    atsResult,
    jobMatch,
    rewrittenResume,
    coverLetter,
    interviewProgress,
  ]);

  // ----------------------------------------------------
  // Upload Resume
  // ----------------------------------------------------

  function saveResume(data) {
    setResume(data);

    // New resume = clear previous AI results

    setAtsResult(null);

    setJobMatch(null);

    setRewrittenResume("");

    setCoverLetter("");

    setInterviewProgress(null);
  }

  // ----------------------------------------------------
  // ATS
  // ----------------------------------------------------

  function saveATS(data) {
    setAtsResult(data);
  }

  // ----------------------------------------------------
  // Job Match
  // ----------------------------------------------------

  function saveJobMatch(data) {
    setJobMatch(data);
  }

  // ----------------------------------------------------
  // Rewrite
  // ----------------------------------------------------

  function saveRewrite(text) {
    setRewrittenResume(text);
  }

  // ----------------------------------------------------
  // Cover Letter
  // ----------------------------------------------------

  function saveCoverLetter(text) {
    setCoverLetter(text);
  }

  // ----------------------------------------------------
  // Interview
  // ----------------------------------------------------

  function saveInterview(data) {
    setInterviewProgress(data);
  }

  // ----------------------------------------------------
  // Update Resume
  // ----------------------------------------------------

  function updateResume(data) {
    setResume((prev) => ({
      ...prev,
      ...data,
    }));
  }

  // ----------------------------------------------------
  // Clear everything
  // ----------------------------------------------------

  function clearResume() {
    setResume(null);

    setAtsResult(null);

    setJobMatch(null);

    setRewrittenResume("");

    setCoverLetter("");

    setInterviewProgress(null);

    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <ResumeContext.Provider
      value={{
        // Resume
        resume,
        setResume: saveResume,
        updateResume,
        clearResume,

        // ATS
        atsResult,
        setAtsResult: saveATS,

        // Job Match
        jobMatch,
        setJobMatch: saveJobMatch,

        // Rewrite
        rewrittenResume,
        setRewrittenResume: saveRewrite,

        // Cover Letter
        coverLetter,
        setCoverLetter: saveCoverLetter,

        // Interview
        interviewProgress,
        setInterviewProgress: saveInterview,

        // Loading
        loading,
        setLoading,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);

  if (!context) {
    throw new Error(
      "useResume must be used inside ResumeProvider"
    );
  }

  return context;
}