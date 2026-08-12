import { Sparkles, ArrowRight, Upload } from "lucide-react";

import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <Card className="mb-8 overflow-hidden">

      <div className="grid lg:grid-cols-2 gap-10 items-center">

        {/* Left */}

        <div>

          <Badge>
            <Sparkles size={14} className="mr-1" />
            CareerCopilot AI
          </Badge>

          <h1 className="mt-6 text-5xl font-bold leading-tight">
            Build a Resume
            <span className="block text-indigo-600">
              That Gets Interviews
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-500 leading-8">
            Upload your resume once and unlock powerful AI
            tools including ATS Checker, Resume Rewrite,
            Cover Letter Generator, Job Match and AI
            Interview Preparation.
          </p>

          <div className="mt-8 flex gap-4">

            <Button size="lg">
              <Upload size={18} />
              Upload Resume
            </Button>

            <Button
              variant="outline"
              size="lg"
            >
              Explore AI
              <ArrowRight size={18} />
            </Button>

          </div>

        </div>

        {/* Right */}

        <div className="flex justify-center">

          <div
            className="
              w-72
              h-72
              rounded-3xl
              bg-gradient-to-br
              from-indigo-600
              via-blue-500
              to-cyan-500
              flex
              items-center
              justify-center
              shadow-2xl
            "
          >
            <Upload
              size={110}
              className="text-white"
            />
          </div>

        </div>

      </div>

    </Card>
  );
}