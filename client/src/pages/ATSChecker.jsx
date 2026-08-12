import { useState, useEffect } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";
import ATSScoreCard from "../components/ats/ATSScoreCard";
import MissingKeywords from "../components/ats/MissingKeywords";
import Loading from "../components/shared/Loading";
import Error from "../components/shared/Error";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

import { useResume } from "../context/ResumeContext";

import {
  ScanSearch,
  CheckCircle2,
  UploadCloud,
} from "lucide-react";

import api from "../services/api";

export default function ATSChecker() {

  const {
    resume,
    atsResult,
    setAtsResult,
  } = useResume();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  // Clear ATS whenever a new resume is uploaded
  useEffect(() => {

    setAtsResult(null);

    setError("");

  }, [resume?.file_name]);

  async function analyzeResume() {

    if (!resume) {

      setError("Please upload your resume first.");

      return;

    }

    try {

      setLoading(true);

      setError("");

      const { data } = await api.post(
        "/ats/analyze",
        {

          resume_text: resume.raw_text,

          skills: resume.skills,

          education: resume.education,

          experience: resume.experience,

        }
      );

      // Save globally
      setAtsResult(data);

    }

    catch (err) {

      console.error(err);

      setError(

        err.response?.data?.detail ||

        "Unable to analyze resume."

      );

    }

    finally {

      setLoading(false);

    }

  }

  if (loading) {

    return (

      <DashboardLayout>

        <Loading

          title="Analyzing Resume"

          message="CareerCopilot AI is checking ATS compatibility..."

        />

      </DashboardLayout>

    );

  }

  return (

    <DashboardLayout>

      <div className="space-y-8">

        {/* Header */}

        <div>

          <h1 className="text-4xl font-bold">

            ATS Resume Checker

          </h1>

          <p className="mt-2 text-slate-500">

            Analyze your uploaded resume using AI.

          </p>

        </div>

        {/* Resume Required */}

        {!resume && (

          <Card className="p-10 text-center">

            <UploadCloud

              size={70}

              className="mx-auto text-indigo-600 mb-5"

            />

            <h2 className="text-2xl font-bold">

              Resume Required

            </h2>

            <p className="mt-3 text-slate-500">

              Upload your resume first.

            </p>

          </Card>

        )}

        {/* Analyze Button */}

        {resume && !atsResult && (

          <Card className="p-8">

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-xl font-semibold">

                  {resume.file_name}

                </h2>

                <p className="text-slate-500">

                  Ready for ATS analysis

                </p>

              </div>

              <Button onClick={analyzeResume}>

                <ScanSearch size={18} />

                <span className="ml-2">

                  Analyze Resume

                </span>

              </Button>

            </div>

          </Card>

        )}

        {/* Error */}

        {error && (

          <Error

            title="Analysis Failed"

            message={error}

          />

        )}

        {/* Result */}

        {atsResult && (

          <>

            <ATSScoreCard

              score={atsResult.score}

            />

            <MissingKeywords

              matched={atsResult.matched}

              missing={atsResult.missing}

            />

            <Card className="p-6">

              <div className="flex items-center gap-2 mb-5">

                <CheckCircle2

                  size={22}

                  className="text-green-600"

                />

                <h2 className="text-xl font-bold">

                  AI Suggestions

                </h2>

              </div>

              <ul className="space-y-3">

                {atsResult.suggestions?.map(

                  (item, index) => (

                    <li

                      key={index}

                      className="rounded-lg bg-slate-100 dark:bg-slate-800 p-4"

                    >

                      {item}

                    </li>

                  )

                )}

              </ul>

            </Card>

          </>

        )}

      </div>

    </DashboardLayout>

  );

}