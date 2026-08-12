import { X } from "lucide-react";

export default function Modal({
  open,
  onClose,
  title,
  children,
  size = "md",
}) {
  if (!open) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/50
        backdrop-blur-sm
        p-4
      "
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`
          w-full
          ${sizes[size]}
          rounded-2xl
          bg-white
          dark:bg-slate-900
          border
          border-slate-200
          dark:border-slate-800
          shadow-2xl
          animate-in
          fade-in
          zoom-in-95
        `}
      >
        {/* Header */}

        <div
          className="
            flex
            items-center
            justify-between
            px-6
            py-5
            border-b
            border-slate-200
            dark:border-slate-800
          "
        >
          <h2 className="text-xl font-bold">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="
              w-10
              h-10
              rounded-lg
              flex
              items-center
              justify-center
              hover:bg-slate-100
              dark:hover:bg-slate-800
              transition
            "
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}

        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}