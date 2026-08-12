import { Loader2 } from "lucide-react";

export default function Loading({
  title = "Loading...",
  message = "Please wait while we process your request.",
}) {
  return (
    <div
      className="
        card
        flex
        flex-col
        items-center
        justify-center
        text-center
        py-20
        px-8
      "
    >
      {/* Spinner */}

      <div
        className="
          w-20
          h-20
          rounded-full
          bg-indigo-100
          dark:bg-indigo-900/30
          flex
          items-center
          justify-center
          mb-6
        "
      >
        <Loader2
          size={40}
          className="
            text-indigo-600
            animate-spin
          "
        />
      </div>

      {/* Title */}

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      {/* Description */}

      <p
        className="
          mt-3
          max-w-md
          text-slate-500
          dark:text-slate-400
        "
      >
        {message}
      </p>

      {/* Progress Bar */}

      <div
        className="
          mt-8
          w-72
          h-2
          rounded-full
          bg-slate-200
          dark:bg-slate-800
          overflow-hidden
        "
      >
        <div
          className="
            h-full
            w-1/2
            rounded-full
            bg-indigo-600
            animate-pulse
          "
        />
      </div>

    </div>
  );
}