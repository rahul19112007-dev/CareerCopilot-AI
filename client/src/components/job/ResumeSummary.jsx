import {
  CheckCircle,
  User,
  GraduationCap,
  FileText,
  Brain,
} from "lucide-react";

import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function ResumeSummary({
  resumeName,
  fullName,
  education,
  skills = [],
}) {
  return (
    <Card className="p-7">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <CheckCircle
          size={28}
          className="text-green-600"
        />

        <div>

          <h2 className="text-2xl font-bold">
            Resume Summary
          </h2>

          <p className="text-slate-500">
            Information extracted from your uploaded resume.
          </p>

        </div>

      </div>

      {/* Resume Name */}

      <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-5">

        <div className="flex items-center gap-3">

          <FileText
            size={20}
            className="text-indigo-600"
          />

          <div>

            <p className="text-sm text-slate-500">
              Uploaded Resume
            </p>

            <h3 className="font-semibold break-all">
              {resumeName || "Resume.pdf"}
            </h3>

          </div>

        </div>

      </div>

      {/* Candidate + Education */}

      <div className="grid md:grid-cols-2 gap-6 mt-6">

        <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-5">

          <div className="flex items-center gap-2 mb-3">

            <User
              size={20}
              className="text-indigo-600"
            />

            <h3 className="font-semibold">
              Candidate
            </h3>

          </div>

          <p className="text-slate-700 dark:text-slate-300">

            {fullName || "Not detected"}

          </p>

        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-5">

          <div className="flex items-center gap-2 mb-3">

            <GraduationCap
              size={20}
              className="text-indigo-600"
            />

            <h3 className="font-semibold">
              Education
            </h3>

          </div>

          <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">

            {education || "Not detected"}

          </p>

        </div>

      </div>

      {/* Skills */}

      <div className="mt-8">

        <div className="flex items-center gap-2 mb-4">

          <Brain
            size={20}
            className="text-indigo-600"
          />

          <h3 className="font-semibold">
            Extracted Skills
          </h3>

        </div>

        {skills.length > 0 ? (

          <div className="flex flex-wrap gap-2">

            {skills.map((skill, index) => (

              <Badge
                key={`${skill}-${index}`}
                variant="primary"
              >
                {skill}
              </Badge>

            ))}

          </div>

        ) : (

          <p className="text-slate-500">
            No skills were detected in the uploaded resume.
          </p>

        )}

      </div>

    </Card>
  );
}