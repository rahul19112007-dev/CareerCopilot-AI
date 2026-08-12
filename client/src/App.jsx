import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import ResumeUpload from "./pages/ResumeUpload";
import ATSChecker from "./pages/ATSChecker";
import ResumeRewrite from "./pages/ResumeRewrite";
import CoverLetter from "./pages/CoverLetter";
import JobMatch from "./pages/JobMatch";
import InterviewPrep from "./pages/InterviewPrep";
import AIChat from "./pages/AIChat";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route
          path="/resume-upload"
          element={<ResumeUpload />}
        />

        <Route
          path="/ats-checker"
          element={<ATSChecker />}
        />

        <Route
          path="/resume-rewrite"
          element={<ResumeRewrite />}
        />

        <Route
          path="/cover-letter"
          element={<CoverLetter />}
        />

        <Route
          path="/job-match"
          element={<JobMatch />}
        />

        <Route
          path="/interview-prep"
          element={<InterviewPrep />}
        />

        <Route
          path="/ai-chat"
          element={<AIChat />}
        />

        <Route path="/settings" element={<Settings />} />

      </Routes>
    </BrowserRouter>
  );
}