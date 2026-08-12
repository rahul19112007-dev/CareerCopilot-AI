import axios from "axios";

import DashboardLayout from "../components/layout/DashboardLayout";
import UploadBox from "../components/upload/UploadBox";
import ResumeInfo from "../components/upload/ResumeInfo";
import ResumePreview from "../components/upload/ResumePreview";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

import {
  Upload,
  Eye,
  Trash2,
} from "lucide-react";

import { useResume } from "../context/ResumeContext";

export default function ResumeUpload() {

  const {
    resume,
    setResume,
    clearResume,

    setAtsResult,
    setJobMatch,
    setRewrittenResume,
    setCoverLetter,
    setInterviewProgress,

    loading,
    setLoading,
  } = useResume();

  //--------------------------------------------------

  async function handleUpload(file) {

    if (!file) return;

    setLoading(true);

    try {

      const formData = new FormData();
      formData.append("file", file);

      const { data } = await axios.post(

        "http://127.0.0.1:8000/resume/upload",

        formData,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }

      );

      console.log("Resume Response", data);

      //--------------------------------------------------
      // Reset previous AI modules
      //--------------------------------------------------

      setAtsResult(null);
      setJobMatch(null);
      setRewrittenResume("");
      setCoverLetter("");
      setInterviewProgress(null);

      //--------------------------------------------------
      // Save uploaded resume
      //--------------------------------------------------

      const resumeObject = {

        file,

        url: URL.createObjectURL(file),

        uploadedAt: new Date().toLocaleString(),

        success: data.success,

        file_name: data.file_name || file.name,

        file_path: data.file_path || "",

        full_name: data.full_name || "",

        email: data.email || "",

        phone: data.phone || "",

        education: data.education || "",

        experience: data.experience || "",

        projects: data.projects || [],

        summary: data.summary || "",

        skills: data.skills || [],

        preview:
          data.preview ||
          data.raw_text ||
          data.text ||
          "",

        raw_text:
          data.raw_text ||
          data.text ||
          "",

      };

      setResume(resumeObject);

      //--------------------------------------------------
      // Initialize dashboard state
      //--------------------------------------------------

      setAtsResult({

        score: 0,

        matched: [],

        missing: [],

        suggestions: [],

      });

      setJobMatch({

        jobs: [],

        resume_score: 0,

        missing_skills: [],

        gap_analysis: [],

      });

    }

    catch (err) {

      console.error(err);

      alert(

        err.response?.data?.detail ||

        "Resume upload failed."

      );

    }

    finally {

      setLoading(false);

    }

  }

  //--------------------------------------------------

  function removeResume() {

    if (resume?.url) {

      URL.revokeObjectURL(resume.url);

    }

    clearResume();

  }

  //--------------------------------------------------

  return (

    <DashboardLayout>

      <div className="space-y-8">

        {/* Header */}

        <div>

          <h1 className="text-4xl font-bold">

            Resume Upload

          </h1>

          <p className="mt-2 text-slate-500">

            Upload your resume to unlock ATS Analysis,
            Resume Rewrite, Cover Letter Generator,
            Job Match and AI Interview.

          </p>

        </div>

        {/* Upload */}

        <UploadBox

          onUpload={handleUpload}

          loading={loading}

        />

        {/* Empty */}

        {!resume && !loading && (

          <Card className="p-12 text-center">

            <Upload

              size={72}

              className="mx-auto mb-6 text-indigo-600"

            />

            <h2 className="text-2xl font-bold">

              No Resume Uploaded

            </h2>

            <p className="mt-3 text-slate-500">

              Upload a PDF or DOCX resume.

            </p>

          </Card>

        )}

        {/* Loading */}

        {loading && (

          <Card className="p-12 text-center">

            <h2 className="text-2xl font-bold">

              Uploading Resume...

            </h2>

            <p className="mt-3 text-slate-500">

              CareerCopilot AI is extracting your resume.

            </p>

          </Card>

        )}

        {/* Resume */}

        {resume && !loading && (

          <>

            <div className="grid xl:grid-cols-2 gap-8">

              <ResumeInfo resume={resume} />

              <ResumePreview resume={resume} />

            </div>

            <Card className="p-6">

              <div className="flex flex-wrap gap-4">

                <Button>

                  <Upload size={18} />

                  <span className="ml-2">

                    Upload Another Resume

                  </span>

                </Button>

                <Button variant="secondary">

                  <Eye size={18} />

                  <span className="ml-2">

                    Preview Resume

                  </span>

                </Button>

                <Button

                  variant="danger"

                  onClick={removeResume}

                >

                  <Trash2 size={18} />

                  <span className="ml-2">

                    Delete Resume

                  </span>

                </Button>

              </div>

            </Card>

          </>

        )}

      </div>

    </DashboardLayout>

  );

}