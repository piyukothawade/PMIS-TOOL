export default function ConfirmModal({
  title,
  message,
  onConfirm,
  onCancel,
}) {
  return (
    <div
      className="
        fixed inset-0
        bg-black/40
        backdrop-blur-sm
        flex items-center justify-center
        z-50
      "
    >
      <div
        className="
          bg-white
          w-full max-w-md
          rounded-3xl
          p-6
          shadow-2xl
        "
      >
        <h2 className="text-2xl font-bold text-gray-800">
          {title}
        </h2>

        <p className="text-gray-500 mt-3">
          {message}
        </p>

        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onCancel}
            className="
              px-5 py-2.5
              rounded-xl
              border border-gray-300
              hover:bg-gray-100
              transition
            "
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="
              px-5 py-2.5
              rounded-xl
              bg-red-500
              text-white
              hover:bg-red-600
              transition
            "
          >
            Delete
          </button>

        </div>
      </div>
    </div>
  );
}