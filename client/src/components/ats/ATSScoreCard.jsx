import {
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";

import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function ATSScoreCard({
  score = 0,
}) {
  const getStatus = () => {
    if (score >= 85)
      return {
        text: "Excellent",
        variant: "success",
        color: "text-emerald-600",
      };

    if (score >= 70)
      return {
        text: "Good",
        variant: "info",
        color: "text-sky-600",
      };

    if (score >= 50)
      return {
        text: "Average",
        variant: "warning",
        color: "text-amber-600",
      };

    return {
      text: "Needs Improvement",
      variant: "danger",
      color: "text-red-600",
    };
  };

  const status = getStatus();

  return (
    <Card className="p-8">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">
            ATS Score
          </h2>

          <p className="mt-2 text-slate-500">
            AI Resume Analysis
          </p>

        </div>

        <Badge variant={status.variant}>
          {status.text}
        </Badge>

      </div>

      <div className="mt-10 flex justify-center">

        <div className="relative">

          <svg
            width="170"
            height="170"
          >
            <circle
              cx="85"
              cy="85"
              r="72"
              stroke="#e5e7eb"
              strokeWidth="12"
              fill="none"
            />

            <circle
              cx="85"
              cy="85"
              r="72"
              stroke="#4f46e5"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={452}
              strokeDashoffset={
                452 - (452 * score) / 100
              }
              transform="rotate(-90 85 85)"
            />

          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <div className="text-5xl font-bold">
              {score}
            </div>

            <div className="text-sm text-slate-500">
              /100
            </div>

          </div>

        </div>

      </div>

      <div className="mt-10 grid grid-cols-3 gap-4">

        <div className="rounded-xl bg-indigo-50 dark:bg-slate-800 p-4 text-center">

          <TrendingUp
            className="mx-auto text-indigo-600"
            size={22}
          />

          <p className="mt-2 text-xs text-slate-500">
            Overall
          </p>

          <h3 className="mt-1 font-bold">
            {score}%
          </h3>

        </div>

        <div className="rounded-xl bg-emerald-50 dark:bg-slate-800 p-4 text-center">

          <CheckCircle2
            className="mx-auto text-emerald-600"
            size={22}
          />

          <p className="mt-2 text-xs text-slate-500">
            Passed
          </p>

          <h3 className="mt-1 font-bold">
            ATS
          </h3>

        </div>

        <div className="rounded-xl bg-red-50 dark:bg-slate-800 p-4 text-center">

          <AlertTriangle
            className="mx-auto text-red-600"
            size={22}
          />

          <p className="mt-2 text-xs text-slate-500">
            Missing
          </p>

          <h3 className="mt-1 font-bold">
            Keywords
          </h3>

        </div>

      </div>

    </Card>
  );
}