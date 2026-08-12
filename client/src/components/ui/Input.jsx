export default function Input({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  name,
  disabled = false,
  required = false,
  className = "",
}) {
  return (
    <div className="w-full space-y-2">

      {label && (
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`
          w-full
          h-11
          rounded-xl
          border
          border-slate-300
          dark:border-slate-700
          bg-white
          dark:bg-slate-900
          px-4
          text-sm
          text-slate-900
          dark:text-white
          placeholder:text-slate-400
          outline-none
          transition-all
          duration-200
          focus:border-indigo-500
          focus:ring-2
          focus:ring-indigo-500/20
          disabled:bg-slate-100
          dark:disabled:bg-slate-800
          disabled:cursor-not-allowed
          ${className}
        `}
      />

    </div>
  );
}