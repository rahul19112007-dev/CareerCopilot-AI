import {
  FileText,
  Copy,
  Download,
  Eye,
} from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";

export default function ResumePreview({ resume }) {

  if (!resume) return null;

  const resumeText =
    resume.raw_text ||
    resume.preview ||
    resume.text ||
    resume.extracted_text ||
    resume.resume_text ||
    "";

  async function copyResume() {

    if (!resumeText) return;

    try {

      await navigator.clipboard.writeText(resumeText);

      alert("Resume copied successfully.");

    } catch {

      alert("Unable to copy resume.");

    }

  }

  function downloadResume() {

    if (!resumeText) return;

    const blob = new Blob(
      [resumeText],
      {
        type: "text/plain",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `${
        resume.file_name ||
        resume.file?.name ||
        "resume"
      }_parsed.txt`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

  }

  return (

    <Card className="p-6">

      {/* Header */}

      <div className="flex items-center justify-between mb-6">

        <div className="flex items-center gap-2">

          <Eye
            size={20}
            className="text-indigo-600"
          />

          <div>

            <h2 className="text-xl font-bold">
              Resume Preview
            </h2>

            <p className="text-sm text-slate-500">
              AI extracted resume text
            </p>

          </div>

        </div>

        <div className="flex gap-3">

          <Button
            variant="secondary"
            disabled={!resumeText}
            onClick={copyResume}
          >

            <Copy size={16} />

            <span className="ml-2">
              Copy
            </span>

          </Button>

          <Button
            disabled={!resumeText}
            onClick={downloadResume}
          >

            <Download size={16} />

            <span className="ml-2">
              Download
            </span>

          </Button>

        </div>

      </div>

      {/* Preview */}

      {resumeText ? (

        <textarea

          readOnly

          value={resumeText}

          className="
            w-full
            h-[550px]
            rounded-xl
            border
            border-slate-200
            dark:border-slate-700
            bg-slate-50
            dark:bg-slate-900
            p-5
            resize-none
            outline-none
            leading-7
            text-sm
          "

        />

      ) : (

        <div
          className="
            h-[550px]
            rounded-xl
            border-2
            border-dashed
            border-slate-300
            dark:border-slate-700
            flex
            flex-col
            justify-center
            items-center
            bg-slate-50
            dark:bg-slate-900
            text-center
            px-10
          "
        >

          <FileText
            size={72}
            className="text-indigo-600 mb-5"
          />

          <h2 className="text-2xl font-bold">

            Resume uploaded successfully

          </h2>

          <p className="mt-4 text-slate-500 max-w-lg">

            AI couldn't find any parsed text.

            <br />

            This usually means your backend did not return
            <strong> raw_text </strong>
            or
            <strong> preview </strong>.

          </p>

        </div>

      )}

    </Card>

  );

}