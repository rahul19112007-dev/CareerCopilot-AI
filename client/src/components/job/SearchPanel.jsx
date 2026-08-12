import {
  Search,
  Briefcase,
  MapPin,
  Globe,
  User,
} from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";

export default function SearchPanel({
  position,
  setPosition,
  location,
  setLocation,
  nationality,
  setNationality,
  experience,
  setExperience,
  onSearch,
}) {
  return (
    <Card className="p-7">

      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Job Search Preferences
        </h2>

        <p className="text-slate-500 mt-2">
          Tell CareerCopilot AI what kind of job you're looking for.
        </p>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Desired Position */}

        <div>

          <label className="block text-sm font-semibold mb-2">
            Desired Job Position
          </label>

          <div className="relative">

            <Briefcase
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="AI Engineer, Data Scientist..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

        </div>

        {/* Preferred Location */}

        <div>

          <label className="block text-sm font-semibold mb-2">
            Preferred Location
          </label>

          <div className="relative">

            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Bangalore, Remote, Germany..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

        </div>

        {/* Nationality */}

        <div>

          <label className="block text-sm font-semibold mb-2">
            Nationality
          </label>

          <div className="relative">

            <Globe
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              placeholder="Indian"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

        </div>

        {/* Experience */}

        <div>

          <label className="block text-sm font-semibold mb-2">
            Experience Level
          </label>

          <div className="relative">

            <User
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
            >
              <option>Fresher</option>
              <option>0–1 Years</option>
              <option>1–3 Years</option>
              <option>3–5 Years</option>
              <option>5+ Years</option>
            </select>

          </div>

        </div>

      </div>

      <div className="mt-8 flex justify-end">

        <Button onClick={onSearch}>

          <Search size={18} />

          <span className="ml-2">
            Find Matching Jobs
          </span>

        </Button>

      </div>

    </Card>
  );
}