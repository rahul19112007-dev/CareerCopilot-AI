import { useEffect, useState } from "react";
import {
  User,
  BriefcaseBusiness,
  Sparkles,
  Bell,
  Shield,
  Save,
  RotateCcw,
  Trash2,
  Lock,
  CheckCircle2,
  MapPin,
  Mail,
  Target,
} from "lucide-react";

import DashboardLayout from "../components/layout/DashboardLayout";
import Card from "../components/ui/Card";
import { useResume } from "../context/ResumeContext";

const STORAGE_KEY = "careercopilot_settings";

const DEFAULT_SETTINGS = {
  fullName: "",
  email: "",
  careerGoal: "AI/ML Engineer",
  desiredPosition: "AI/ML Engineer",
  preferredLocation: "India",
  experience: "Fresher",
  workMode: "Hybrid",

  aiRecommendations: true,
  jobMatchAnalysis: true,
  detailedSuggestions: true,

  jobNotifications: true,
  resumeNotifications: true,
  interviewReminders: true,

  showSalary: true,
  showOutsideLocation: false,
  autoSaveJobs: true,
};

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return DEFAULT_SETTINGS;
    }

    return {
      ...DEFAULT_SETTINGS,
      ...JSON.parse(saved),
    };
  } catch (error) {
    console.error("Unable to load settings:", error);
    return DEFAULT_SETTINGS;
  }
}

export default function Settings() {
  const { resume } = useResume();

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedSettings = loadSettings();

    setSettings({
      ...storedSettings,
      fullName: storedSettings.fullName || resume?.full_name || "",
      email: storedSettings.email || resume?.email || "",
    });
  }, [resume]);

  function updateSetting(key, value) {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
  }

  function handleSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setSaved(true);

      window.setTimeout(() => {
        setSaved(false);
      }, 3000);
    } catch (error) {
      console.error("Unable to save settings:", error);
    }
  }

  function handleReset() {
    const confirmed = window.confirm(
      "Reset all CareerCopilot settings to their default values?"
    );

    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);

    setSettings({
      ...DEFAULT_SETTINGS,
      fullName: resume?.full_name || "",
      email: resume?.email || "",
    });

    setSaved(false);
  }

  function handleClearData() {
    const confirmed = window.confirm(
      "This will remove your saved CareerCopilot settings from this browser. Continue?"
    );

    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);

    setSettings({
      ...DEFAULT_SETTINGS,
      fullName: "",
      email: "",
    });

    setSaved(false);
  }

  function Toggle({ label, description, value, onChange }) {
    return (
      <div className="flex items-center justify-between gap-6 py-4">
        <div className="min-w-0">
          <p className="font-medium text-slate-900 dark:text-white">{label}</p>

          {description && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onChange(!value)}
          aria-label={`${label}: ${value ? "On" : "Off"}`}
          aria-pressed={value}
          className={`
            relative
            shrink-0
            h-7
            w-12
            rounded-full
            transition-colors
            duration-200
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-500
            focus:ring-offset-2
            dark:focus:ring-offset-slate-950
            ${value ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-700"}
          `}
        >
          <span
            className={`
              absolute
              top-1
              h-5
              w-5
              rounded-full
              bg-white
              shadow
              transition-transform
              duration-200
              ${value ? "translate-x-6" : "translate-x-1"}
            `}
          />
        </button>
      </div>
    );
  }

  const inputClass = `
    w-full
    rounded-xl
    border
    border-slate-200
    dark:border-slate-700
    bg-white
    dark:bg-slate-900
    px-4
    py-3
    text-slate-900
    dark:text-white
    placeholder:text-slate-400
    outline-none
    transition
    focus:border-indigo-500
    focus:ring-2
    focus:ring-indigo-500/20
  `;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg">
                <Sparkles size={24} className="text-white" />
              </div>

              <div>
                <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
                  Settings
                </h1>

                <p className="mt-1 text-slate-500 dark:text-slate-400">
                  Manage your CareerCopilot AI preferences.
                </p>
              </div>
            </div>
          </div>

          {saved && (
            <div className="flex items-center gap-2 rounded-xl bg-green-100 px-4 py-3 text-sm font-medium text-green-700 dark:bg-green-900/20 dark:text-green-400">
              <CheckCircle2 size={18} />
              Settings saved successfully
            </div>
          )}
        </div>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-6 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-900/30">
                <User size={20} className="text-indigo-600 dark:text-indigo-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Profile
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Update your basic career information.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 p-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={settings.fullName}
                  onChange={(e) => updateSetting("fullName", e.target.value)}
                  placeholder="Enter your full name"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Email
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => updateSetting("email", e.target.value)}
                  placeholder="Enter your email"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Career Goal
              </label>

              <div className="relative">
                <Target
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={settings.careerGoal}
                  onChange={(e) => updateSetting("careerGoal", e.target.value)}
                  placeholder="Example: AI/ML Engineer"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Desired Position
              </label>

              <div className="relative">
                <BriefcaseBusiness
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={settings.desiredPosition}
                  onChange={(e) => updateSetting("desiredPosition", e.target.value)}
                  placeholder="Example: Machine Learning Engineer"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-6 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 dark:bg-cyan-900/30">
                <BriefcaseBusiness size={20} className="text-cyan-600 dark:text-cyan-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Job Preferences
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Tell CareerCopilot what opportunities you prefer.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 p-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Desired Position
              </label>

              <input
                type="text"
                value={settings.desiredPosition}
                onChange={(e) => updateSetting("desiredPosition", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Preferred Location
              </label>

              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={settings.preferredLocation}
                  onChange={(e) => updateSetting("preferredLocation", e.target.value)}
                  placeholder="Example: India"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Experience Level
              </label>

              <select
                value={settings.experience}
                onChange={(e) => updateSetting("experience", e.target.value)}
                className={inputClass}
              >
                <option value="Fresher">Fresher</option>
                <option value="0-1 Years">0–1 Years</option>
                <option value="1-3 Years">1–3 Years</option>
                <option value="3-5 Years">3–5 Years</option>
                <option value="5+ Years">5+ Years</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Work Mode
              </label>

              <select
                value={settings.workMode}
                onChange={(e) => updateSetting("workMode", e.target.value)}
                className={inputClass}
              >
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
                <option value="On-site">On-site</option>
                <option value="Any">Any</option>
              </select>
            </div>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-6 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-900/30">
                <Sparkles size={20} className="text-violet-600 dark:text-violet-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  AI Preferences
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Control how CareerCopilot AI assists you.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-200 px-6 dark:divide-slate-800">
            <Toggle
              label="AI Job Recommendations"
              description="Use AI to recommend relevant job opportunities."
              value={settings.aiRecommendations}
              onChange={(value) => updateSetting("aiRecommendations", value)}
            />

            <Toggle
              label="Job Match Analysis"
              description="Calculate your resume compatibility with available jobs."
              value={settings.jobMatchAnalysis}
              onChange={(value) => updateSetting("jobMatchAnalysis", value)}
            />

            <Toggle
              label="Detailed AI Suggestions"
              description="Show detailed recommendations for improving your resume."
              value={settings.detailedSuggestions}
              onChange={(value) => updateSetting("detailedSuggestions", value)}
            />
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-6 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/30">
                <Bell size={20} className="text-amber-600 dark:text-amber-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Notifications
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Choose which career updates you want to receive.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-200 px-6 dark:divide-slate-800">
            <Toggle
              label="New Job Matches"
              description="Notify me when new matching opportunities are available."
              value={settings.jobNotifications}
              onChange={(value) => updateSetting("jobNotifications", value)}
            />

            <Toggle
              label="Resume Analysis Updates"
              description="Receive updates about your ATS and resume analysis."
              value={settings.resumeNotifications}
              onChange={(value) => updateSetting("resumeNotifications", value)}
            />

            <Toggle
              label="Interview Reminders"
              description="Receive reminders for interview preparation."
              value={settings.interviewReminders}
              onChange={(value) => updateSetting("interviewReminders", value)}
            />
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-6 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30">
                <Target size={20} className="text-green-600 dark:text-green-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Application Preferences
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Customize the jobs and recommendations you see.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-200 px-6 dark:divide-slate-800">
            <Toggle
              label="Auto-save Job Matches"
              description="Automatically keep your recommended jobs available in your dashboard."
              value={settings.autoSaveJobs}
              onChange={(value) => updateSetting("autoSaveJobs", value)}
            />

            <Toggle
              label="Show Salary Information"
              description="Display available salary information in job recommendations."
              value={settings.showSalary}
              onChange={(value) => updateSetting("showSalary", value)}
            />

            <Toggle
              label="Show Jobs Outside Preferred Location"
              description="Allow AI to recommend opportunities outside your selected location."
              value={settings.showOutsideLocation}
              onChange={(value) => updateSetting("showOutsideLocation", value)}
            />
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-6 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                <Shield size={20} className="text-slate-600 dark:text-slate-300" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Account & Security
                </h2>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Manage your account data and security.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 p-6 sm:grid-cols-2">
            <button
              type="button"
              onClick={() =>
                alert(
                  "Password management will be available when authentication is connected."
                )
              }
              className="
                flex
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-slate-200
                dark:border-slate-700
                px-4
                py-3
                font-medium
                text-slate-700
                dark:text-slate-200
                transition
                hover:bg-slate-100
                dark:hover:bg-slate-800
              "
            >
              <Lock size={18} />
              Change Password
            </button>

            <button
              type="button"
              onClick={handleClearData}
              className="
                flex
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-red-200
                px-4
                py-3
                font-medium
                text-red-600
                transition
                hover:bg-red-50
                dark:border-red-900/50
                dark:text-red-400
                dark:hover:bg-red-900/20
              "
            >
              <Trash2 size={18} />
              Clear Saved Settings
            </button>
          </div>
        </Card>

        <div className="sticky bottom-4 z-20">
          <div
            className="
              flex
              flex-col
              gap-3
              rounded-2xl
              border
              border-slate-200
              bg-white/95
              p-4
              shadow-xl
              backdrop-blur
              dark:border-slate-800
              dark:bg-slate-900/95
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <div className="text-sm text-slate-500 dark:text-slate-400">
              Your settings are stored locally in this browser.
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-200
                  px-5
                  py-3
                  font-medium
                  text-slate-700
                  transition
                  hover:bg-slate-100
                  dark:border-slate-700
                  dark:text-slate-200
                  dark:hover:bg-slate-800
                "
              >
                <RotateCcw size={18} />
                Reset
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-indigo-600
                  px-6
                  py-3
                  font-semibold
                  text-white
                  shadow-lg
                  transition
                  hover:bg-indigo-700
                  focus:outline-none
                  focus:ring-2
                  focus:ring-indigo-500
                  focus:ring-offset-2
                  dark:focus:ring-offset-slate-950
                "
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
