import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";

const AdminLogoutModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      
      <div className="bg-white w-[90%] max-w-md rounded-3xl shadow-2xl p-8 animate-scaleIn">

        {/* Icon */}
        <div className="flex justify-center mb-5">
          <div className="bg-red-100 p-4 rounded-full">
            <FaExclamationTriangle className="text-red-600 text-3xl" />
          </div>
        </div>

        {/* Text */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Confirm Logout
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Are you sure you want to logout from Admin Panel?
        </p>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition"
          >
            Confirm
          </button>
        </div>

      </div>
    </div>
  );
};

export default AdminLogoutModal;
