import {
  FileText,
  ScanSearch,
  Briefcase,
  TrendingUp,
} from "lucide-react";

import Card from "../ui/Card";
import { useResume } from "../../context/ResumeContext";

export default function StatsGrid() {
  const { resume, atsResult, jobMatch } = useResume();

  const resumeUploaded = !!resume;

  const atsScore =
    atsResult?.score ??
    jobMatch?.resume_score ??
    "--";

  const jobsMatched =
    jobMatch?.jobs?.length ?? 0;

  let progress = "Waiting";

  if (resumeUploaded) progress = "Resume Uploaded";

  if (atsResult) progress = "ATS Completed";

  if (jobMatch?.jobs?.length)
    progress = "Job Matching Complete";

  const stats = [
    {
      title: "Resume",
      value: resumeUploaded ? "Uploaded" : "Not Uploaded",
      icon: FileText,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "ATS Score",
      value: atsScore === "--" ? "--" : `${atsScore}%`,
      icon: ScanSearch,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Job Matches",
      value: jobsMatched,
      icon: Briefcase,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Progress",
      value: progress,
      icon: TrendingUp,
      color: "bg-sky-100 text-sky-600",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            hover
            className="p-6 transition-all duration-300"
          >
            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  {item.title}
                </p>

                <h2 className="mt-3 text-3xl font-bold break-words">
                  {item.value}
                </h2>

              </div>

              <div
                className={`
                  w-14
                  h-14
                  rounded-2xl
                  flex
                  items-center
                  justify-center
                  ${item.color}
                `}
              >
                <Icon size={24} />
              </div>

            </div>
          </Card>
        );
      })}
    </div>
  );
}