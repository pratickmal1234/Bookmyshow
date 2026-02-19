import React from "react";

const CancelModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
      <div className="bg-gradient-to-br from-[#1e1b4b] to-[#312e81] p-8 rounded-3xl w-[400px] shadow-2xl border border-white/20">

        <h2 className="text-xl font-bold text-white mb-4">
          Cancel Booking?
        </h2>

        <p className="text-gray-300 mb-6">
          Are you sure you want to cancel this booking?
          This action cannot be undone.
        </p>

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gray-500/20 text-gray-300 border border-gray-400/30 hover:bg-gray-500 hover:text-white transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-5 py-2 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500 hover:text-white transition"
          >
            Confirm
          </button>
        </div>

      </div>
    </div>
  );
};

export default CancelModal;
