// Button.jsx

export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}) {
  const variants = {
    primary:
      "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-lg",

    secondary:
      "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100",

    danger:
      "bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-5 py-3
        rounded-xl
        font-medium
        transition-all duration-200
        active:scale-[0.98]
        disabled:opacity-50
        disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}