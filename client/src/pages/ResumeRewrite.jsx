import { useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

import RewriteEditor from "../components/resume/RewriteEditor";
import Loading from "../components/shared/Loading";
import Error from "../components/shared/Error";

import { useResume } from "../context/ResumeContext";

import {
  Wand2,
  UploadCloud,
  FileText,
} from "lucide-react";

import api from "../services/api";

export default function ResumeRewriter() {

  const { resume } = useResume();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [rewrittenResume, setRewrittenResume] =
    useState("");

  async function rewriteResume() {

    if (!resume) {
      setError("Please upload your resume first.");
      return;
    }

    try {

      setLoading(true);
      setError("");

      const { data } = await api.post(
        "/rewrite",
        {
          resume: resume.raw_text,
          role: "Software Engineer",
        }
      );

      setRewrittenResume(
        data.rewritten_resume
      );

    } catch (err) {

      console.error(err);

      if (err.response) {

        setError(

          err.response.data?.detail ||

          "Resume rewrite failed."

        );

      } else {

        setError("Cannot connect to server.");

      }

    } finally {

      setLoading(false);

    }

  }

  if (loading) {

    return (

      <DashboardLayout>

        <Loading
          title="Rewriting Resume..."
          message="CareerCopilot AI is improving your resume."
        />

      </DashboardLayout>

    );

  }

  return (

    <DashboardLayout>

      <div className="space-y-8">

        <div>

          <h1 className="text-4xl font-bold">

            AI Resume Rewriter

          </h1>

          <p className="mt-2 text-slate-500">

            Rewrite your uploaded resume with AI.

          </p>

        </div>

        {!resume && (

          <Card className="p-12 text-center">

            <UploadCloud
              size={70}
              className="mx-auto text-indigo-600 mb-6"
            />

            <h2 className="text-2xl font-bold">

              Resume Required

            </h2>

            <p className="mt-3 text-slate-500">

              Please upload your resume first.

            </p>

          </Card>

        )}

        {resume && !rewrittenResume && (

          <Card className="p-8">

            <div className="flex justify-between items-center">

              <div>

                <div className="flex items-center gap-2">

                  <FileText
                    size={22}
                    className="text-indigo-600"
                  />

                  <h2 className="text-xl font-semibold">

                    Uploaded Resume

                  </h2>

                </div>

                <p className="mt-2 text-slate-500">

                  {resume.file_name || resume.file?.name}

                </p>

              </div>

              <Button
                onClick={rewriteResume}
              >

                <Wand2 size={18} />

                <span className="ml-2">

                  Rewrite Resume

                </span>

              </Button>

            </div>

          </Card>

        )}

        {error && (

          <Error

            title="Rewrite Failed"

            message={
              typeof error === "string"
                ? error
                : JSON.stringify(error)
            }

          />

        )}

        {rewrittenResume && (

          <RewriteEditor

            value={rewrittenResume}

            onChange={setRewrittenResume}

          />

        )}

      </div>

    </DashboardLayout>

  );

}