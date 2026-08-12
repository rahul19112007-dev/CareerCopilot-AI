import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  onRetry,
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
        py-16
        px-8
      "
    >
      {/* Icon */}

      <div
        className="
          w-20
          h-20
          rounded-full
          bg-red-100
          dark:bg-red-900/30
          flex
          items-center
          justify-center
          mb-6
        "
      >
        <AlertTriangle
          size={40}
          className="text-red-600"
        />
      </div>

      {/* Title */}

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      {/* Message */}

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

      {/* Retry Button */}

      {onRetry && (
        <button
          onClick={onRetry}
          className="btn-primary mt-8 flex items-center gap-2"
        >
          <RefreshCw size={18} />
          Try Again
        </button>
      )}
    </div>
  );
}