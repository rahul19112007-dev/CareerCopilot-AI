import clsx from "clsx";

export default function Badge({
  children,

  variant = "primary",

  size = "md",

  rounded = true,

  dot = false,

  icon = null,

  onClick,

  className = "",

}) {

  const variants = {

    primary:
      "bg-indigo-100 text-indigo-700 border border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800",

    success:
      "bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800",

    warning:
      "bg-amber-100 text-amber-700 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",

    danger:
      "bg-red-100 text-red-700 border border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",

    info:
      "bg-sky-100 text-sky-700 border border-sky-200 dark:bg-sky-900/30 dark:text-sky-300 dark:border-sky-800",

    gray:
      "bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",

    purple:
      "bg-purple-100 text-purple-700 border border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800",

    pink:
      "bg-pink-100 text-pink-700 border border-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800",

  };

  const sizes = {

    sm:
      "text-[10px] px-2 py-0.5 gap-1",

    md:
      "text-xs px-3 py-1 gap-1.5",

    lg:
      "text-sm px-4 py-1.5 gap-2",

  };

  return (

    <span

      onClick={onClick}

      className={clsx(

        "inline-flex items-center font-semibold transition-all duration-200 select-none",

        rounded
          ? "rounded-full"
          : "rounded-lg",

        sizes[size],

        variants[variant],

        onClick &&
          "cursor-pointer hover:scale-105 active:scale-95",

        className

      )}

    >

      {dot && (

        <span
          className="
            h-2
            w-2
            rounded-full
            bg-current
            opacity-80
          "
        />

      )}

      {icon && (

        <span className="flex items-center">

          {icon}

        </span>

      )}

      <span>

        {children}

      </span>

    </span>

  );

}