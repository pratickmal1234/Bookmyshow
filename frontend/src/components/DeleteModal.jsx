import React from "react";

export default function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This item will be permanently deleted."
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">

      <div className="bg-white rounded-2xl p-8 w-[90%] max-w-md shadow-2xl text-center animate-fadeIn">

        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          ⚠️ {title}
        </h3>

        <p className="text-gray-600 mb-8">
          {message}
        </p>

        <div className="flex justify-center gap-4">

          {/* Cancel */}
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          {/* Confirm */}
          <button
            onClick={onConfirm}
            className="px-6 py-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition shadow-lg"
          >
            Confirm
          </button>

        </div>

      </div>

    </div>
  );
}
