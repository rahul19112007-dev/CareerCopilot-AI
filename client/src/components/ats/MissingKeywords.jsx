import {
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function MissingKeywords({
  missing = [],
  matched = [],
}) {
  return (
    <Card className="p-8">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold">
            Keywords Analysis
          </h2>

          <p className="mt-2 text-slate-500">
            AI compared your resume with the Job Description.
          </p>
        </div>

        <Badge variant="warning">
          {missing.length} Missing
        </Badge>

      </div>

      {/* Missing Keywords */}

      <div className="mt-8">

        <div className="flex items-center gap-2 mb-4">

          <AlertTriangle
            size={18}
            className="text-red-500"
          />

          <h3 className="font-semibold">
            Missing Keywords
          </h3>

        </div>

        {missing.length > 0 ? (

          <div className="flex flex-wrap gap-3">

            {missing.map((item, index) => (

              <span
                key={index}
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-red-100
                  text-red-700
                  dark:bg-red-900/30
                  dark:text-red-300
                  text-sm
                  font-medium
                "
              >
                {item}
              </span>

            ))}

          </div>

        ) : (

          <p className="text-emerald-600 font-medium">
            No missing keywords 🎉
          </p>

        )}

      </div>

      {/* Matched Keywords */}

      <div className="mt-10">

        <div className="flex items-center gap-2 mb-4">

          <CheckCircle2
            size={18}
            className="text-emerald-600"
          />

          <h3 className="font-semibold">
            Matched Keywords
          </h3>

        </div>

        {matched.length > 0 ? (

          <div className="flex flex-wrap gap-3">

            {matched.map((item, index) => (

              <span
                key={index}
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-emerald-100
                  text-emerald-700
                  dark:bg-emerald-900/30
                  dark:text-emerald-300
                  text-sm
                  font-medium
                "
              >
                {item}
              </span>

            ))}

          </div>

        ) : (

          <p className="text-slate-500">
            No matched keywords found.
          </p>

        )}

      </div>

    </Card>
  );
}