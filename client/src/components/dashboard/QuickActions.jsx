import {
  ScanSearch,
  FilePenLine,
  FileText,
  Briefcase,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Card from "../ui/Card";

const actions = [
  {
    title: "ATS Checker",
    desc: "Analyze your resume",
    icon: ScanSearch,
    color: "bg-indigo-100 text-indigo-600",
    path: "/ats-checker",
  },
  {
    title: "Resume Rewrite",
    desc: "Improve your resume",
    icon: FilePenLine,
    color: "bg-emerald-100 text-emerald-600",
    path: "/resume-rewrite",
  },
  {
    title: "Cover Letter",
    desc: "Generate instantly",
    icon: FileText,
    color: "bg-amber-100 text-amber-600",
    path: "/cover-letter",
  },
  {
    title: "Job Match",
    desc: "Find matching jobs",
    icon: Briefcase,
    color: "bg-sky-100 text-sky-600",
    path: "/job-match",
  },
  {
    title: "AI Interview",
    desc: "Practice with AI",
    icon: MessageSquare,
    color: "bg-rose-100 text-rose-600",
    path: "/Interview-Prep",
  },
];

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <Card className="p-6">

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">
            Quick Actions
          </h2>

          <p className="text-slate-500 mt-1">
            Jump directly to any AI tool.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-5">

        {actions.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              onClick={() => navigate(item.path)}
              className="
                group
                rounded-2xl
                border
                border-slate-200
                dark:border-slate-800
                p-5
                text-left
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
                bg-white
                dark:bg-slate-900
              "
            >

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

              <h3 className="mt-5 font-semibold text-lg">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {item.desc}
              </p>

              <div className="mt-5 flex items-center text-indigo-600 font-medium text-sm">

                Open

                <ArrowRight
                  size={16}
                  className="
                    ml-2
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                />

              </div>

            </button>
          );
        })}

      </div>

    </Card>
  );
}