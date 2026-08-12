import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export default function UploadBox({
  onUpload,
  loading = false,
}) {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const validateFile = (selected) => {
    if (!selected) return false;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(selected.type)) {
      setError("Only PDF and DOCX files are allowed.");
      return false;
    }

    if (selected.size > MAX_SIZE) {
      setError("File size must be less than 5MB.");
      return false;
    }

    setError("");
    return true;
  };

  const handleFile = (selected) => {
    if (!validateFile(selected)) return;

    setFile(selected);

    // Reset input so same file can be selected again
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleUpload = () => {
    if (!file) return;

    if (onUpload) {
      onUpload(file);
    }
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;

    if (bytes < 1024 * 1024)
      return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  };

  return (
    <Card
      title="Upload Resume"
      subtitle="PDF or DOCX • Maximum 5 MB"
    >
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();

          setDragging(false);

          handleFile(e.dataTransfer.files[0]);
        }}
        className={`
          mt-6
          rounded-2xl
          border-2
          border-dashed
          cursor-pointer
          transition-all
          p-12
          text-center

          ${
            dragging
              ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/20"
              : "border-slate-300 dark:border-slate-700 hover:border-indigo-500"
          }
        `}
      >
        <input
          ref={inputRef}
          hidden
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) =>
            handleFile(e.target.files?.[0])
          }
        />

        <UploadCloud
          size={56}
          className="mx-auto text-indigo-600"
        />

        <h2 className="mt-5 text-xl font-bold">
          Drag & Drop Resume
        </h2>

        <p className="mt-2 text-slate-500">
          Click here or drag your resume
        </p>

        <p className="text-sm text-slate-400 mt-2">
          Supported: PDF, DOC, DOCX
        </p>

        {file && (
          <div className="mt-8 rounded-xl border border-green-300 bg-green-50 dark:bg-green-900/20 p-4">

            <div className="flex items-center justify-center gap-3">

              <CheckCircle
                size={22}
                className="text-green-600"
              />

              <FileText
                size={22}
                className="text-indigo-600"
              />

              <div className="text-left">

                <p className="font-semibold">
                  {file.name}
                </p>

                <p className="text-sm text-slate-500">
                  {formatSize(file.size)}
                </p>

              </div>

            </div>

          </div>
        )}

        {error && (
          <div className="mt-6 flex justify-center items-center gap-2 text-red-600">

            <AlertCircle size={18} />

            <span>{error}</span>

          </div>
        )}
      </div>

      <div className="mt-8">

        <Button
          className="w-full"
          disabled={!file || loading}
          onClick={handleUpload}
        >
          {loading
            ? "Uploading..."
            : "Upload Resume"}
        </Button>

      </div>
    </Card>
  );
}