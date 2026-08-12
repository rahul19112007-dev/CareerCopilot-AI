import { FileSearch } from "lucide-react";

export default function EmptyState({
  title = "Nothing Here",
  description = "No data available.",
  icon,
}) {
  const Icon = icon || FileSearch;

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
        <Icon
          size={40}
          className="text-indigo-600"
        />
      </div>

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <p
        className="
          mt-3
          max-w-md
          text-slate-500
          dark:text-slate-400
        "
      >
        {description}
      </p>
    </div>
  );
}