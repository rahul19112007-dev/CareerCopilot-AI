export default function Card({
  children,
  title,
  subtitle,
  className = "",
}) {
  return (
    <div
      className={`
        rounded-2xl
        border
        border-slate-200
        dark:border-slate-800
        bg-white
        dark:bg-slate-900
        shadow-sm
        hover:shadow-lg
        transition-all
        duration-300
        ${className}
      `}
    >
      {(title || subtitle) && (
        <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-5">

          {title && (
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {title}
            </h2>
          )}

          {subtitle && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          )}

        </div>
      )}

      <div className="p-6">

        {children}

      </div>

    </div>
  );
}