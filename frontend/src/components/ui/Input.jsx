// Input.jsx

export default function Input({
  label,
  error,
  icon,
  className = "",
  ...props
}) {
  return (
    <div className="mb-5">
      {/* Label */}
      {label && (
        <label className="block mb-2 text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}

      {/* Input Wrapper */}
      <div className="relative">
        {/* Icon */}
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}

        {/* Input */}
        <input
          {...props}
          className={`
            w-full
            ${icon ? "pl-12" : "pl-4"}
            pr-4 py-3
            rounded-2xl
            border
            bg-white/90
            backdrop-blur-sm
            border-gray-200
            text-gray-800
            placeholder-gray-400
            shadow-sm
            outline-none
            transition-all duration-200

            focus:ring-4
            focus:ring-indigo-100
            focus:border-indigo-500
            focus:bg-white

            hover:border-gray-300

            ${error ? "border-red-400 focus:ring-red-100 focus:border-red-500" : ""}
            ${className}
          `}
        />
      </div>

      {/* Error Message */}
      {error && (
        <p className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}