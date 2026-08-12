import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Briefcase,
  FileText,
  Calendar,
  HardDrive,
} from "lucide-react";

import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function ResumeInfo({ resume }) {
  if (!resume) return null;

  const fullName =
    resume.full_name ||
    resume.name ||
    "Not detected";

  const email =
    resume.email ||
    "Not detected";

  const phone =
    resume.phone ||
    "Not detected";

  const education =
    resume.education ||
    "Not detected";

  const experience =
    resume.experience ||
    "Not detected";

  const skills =
    Array.isArray(resume.skills)
      ? resume.skills
      : [];

  const fileName =
    resume.file?.name ||
    resume.file_name ||
    "-";

  const fileType =
    resume.file?.type ||
    resume.type ||
    "-";

  const fileSize =
    resume.file
      ? `${(resume.file.size / 1024).toFixed(1)} KB`
      : "-";

  return (
    <Card
      title="Resume Information"
      subtitle="AI extracted profile details"
    >
      {/* Uploaded Resume */}

      <section className="mb-8">

        <h3 className="text-lg font-semibold mb-4">
          Uploaded Resume
        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          <InfoItem
            icon={<FileText size={18} />}
            label="File Name"
            value={fileName}
          />

          <InfoItem
            icon={<HardDrive size={18} />}
            label="File Size"
            value={fileSize}
          />

          <InfoItem
            icon={<Calendar size={18} />}
            label="Uploaded At"
            value={resume.uploadedAt || "-"}
          />

          <InfoItem
            icon={<FileText size={18} />}
            label="File Type"
            value={fileType}
          />

        </div>

      </section>

      {/* AI Information */}

      <section>

        <h3 className="text-lg font-semibold mb-4">
          AI Extracted Information
        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          <InfoItem
            icon={<User size={18} />}
            label="Full Name"
            value={fullName}
          />

          <InfoItem
            icon={<Mail size={18} />}
            label="Email"
            value={email}
          />

          <InfoItem
            icon={<Phone size={18} />}
            label="Phone"
            value={phone}
          />

          <InfoItem
            icon={<GraduationCap size={18} />}
            label="Education"
            value={education}
          />

        </div>

      </section>

      {/* Experience */}

      <section className="mt-8">

        <div className="flex items-center gap-2 mb-3">

          <Briefcase
            size={18}
            className="text-indigo-600"
          />

          <h3 className="font-semibold">
            Experience
          </h3>

        </div>

        <div
          className="
            rounded-xl
            border
            border-slate-200
            dark:border-slate-700
            bg-slate-50
            dark:bg-slate-900
            p-4
            whitespace-pre-wrap
            break-words
            leading-7
          "
        >
          {experience}
        </div>

      </section>

      {/* Skills */}

      <section className="mt-8">

        <h3 className="font-semibold mb-3">
          Skills
        </h3>

        <div className="flex flex-wrap gap-2">

          {skills.length > 0 ? (
            skills.map((skill, index) => (
              <Badge
                key={`${skill}-${index}`}
                variant="primary"
              >
                {skill}
              </Badge>
            ))
          ) : (
            <span className="text-slate-500">
              No skills detected.
            </span>
          )}

        </div>

      </section>

    </Card>
  );
}

function InfoItem({
  icon,
  label,
  value,
}) {
  return (
    <div
      className="
        rounded-xl
        border
        border-slate-200
        dark:border-slate-700
        bg-white
        dark:bg-slate-900
        p-4
      "
    >
      <div className="flex items-center gap-2 text-indigo-600 mb-2">

        {icon}

        <span className="text-sm font-medium">
          {label}
        </span>

      </div>

      <p
        className="
          font-semibold
          text-slate-900
          dark:text-white
          whitespace-pre-wrap
          break-words
        "
      >
        {value}
      </p>

    </div>
  );
}