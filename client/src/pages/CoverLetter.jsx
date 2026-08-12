import { useState } from "react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Loading from "../components/shared/Loading";
import Error from "../components/shared/Error";

export default function CoverLetter() {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [coverLetter, setCoverLetter] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateCoverLetter = async () => {
    if (!jobTitle || !company) return;

    try {
      setLoading(true);
      setError("");

      // -------- Demo --------
      setTimeout(() => {
        setCoverLetter(`Dear Hiring Manager,

I am excited to apply for the ${jobTitle} position at ${company}.

With strong experience in React, JavaScript, Python, FastAPI and AI/ML, I enjoy building scalable and user-friendly applications.

I believe my technical skills, problem-solving ability and passion for continuous learning make me a strong candidate for your team.

Thank you for your time and consideration.

Sincerely,
Rahul Malik`);

        setLoading(false);
      }, 1800);

      /*
      // FastAPI

      const res = await axios.post(
        "http://localhost:8000/api/cover-letter",
        {
          jobTitle,
          company,
        }
      );

      setCoverLetter(res.data.coverLetter);
      */

    } catch {
      setLoading(false);
      setError("Unable to generate cover letter.");
    }
  };

  if (loading) {
    return (
      <Loading
        title="Generating Cover Letter"
        message="AI is writing a professional cover letter..."
      />
    );
  }

  if (error) {
    return (
      <Error
        title="Generation Failed"
        message={error}
      />
    );
  }

  return (
    <div className="space-y-8">

      <Card
        title="AI Cover Letter Generator"
        subtitle="Generate a personalized cover letter in seconds"
      >
        <div className="grid md:grid-cols-2 gap-5">

          <input
            value={jobTitle}
            onChange={(e) =>
              setJobTitle(e.target.value)
            }
            placeholder="Job Title"
            className="input"
          />

          <input
            value={company}
            onChange={(e) =>
              setCompany(e.target.value)
            }
            placeholder="Company Name"
            className="input"
          />

        </div>

        <Button
          className="mt-6"
          onClick={generateCoverLetter}
        >
          Generate Cover Letter
        </Button>

      </Card>

      {coverLetter && (

        <Card
          title="Generated Cover Letter"
        >
          <textarea
            value={coverLetter}
            readOnly
            className="
              w-full
              h-[450px]
              border
              rounded-xl
              p-4
              resize-none
            "
          />

          <Button
            className="mt-5"
            onClick={() =>
              navigator.clipboard.writeText(
                coverLetter
              )
            }
          >
            Copy Cover Letter
          </Button>

        </Card>

      )}

    </div>
  );
}