// import React, { useState } from "react";
// import api from "../api";
// import { useNavigate } from "react-router-dom";
// import LogoutConfirmModal from "./LogoutConfirmModal ";

// const ProfileModal = ({ isOpen, onClose, currentUser, refreshUser }) => {
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(
//     currentUser?.profilePic
//       ? `http://localhost:8008${currentUser.profilePic}`
//       : null
//   );

//   const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
//   const navigate = useNavigate();

//   if (!isOpen) return null;

//   const handleUpload = async () => {
//     if (!image) return alert("Select image");

//     const formData = new FormData();
//     formData.append("profilePic", image);

//     try {
//       const res = await api.put("/user/updateProfilePic", formData);
//       refreshUser(res.data.user);
//       onClose();
//     } catch {
//       alert("Upload failed");
//     }
//   };

//   const handleLogout = async () => {
//     try {
//       await api.delete("/user/logout", {}, { withCredentials: true });
//       localStorage.removeItem("user");
//       navigate("/user/login");
//     } catch (error) {
//       alert("Logout failed");
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//       <div className="bg-white p-8 rounded-3xl shadow-2xl w-96 text-center">
//         <h2 className="text-xl font-bold mb-5">Update Profile</h2>

//         <div className="flex justify-center mb-5">
//           <img
//             src={
//               preview ||
//               "https://cdn-icons-png.flaticon.com/512/149/149071.png"
//             }
//             alt="profile"
//             className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500"
//           />
//         </div>

//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) => {
//             setImage(e.target.files[0]);
//             setPreview(URL.createObjectURL(e.target.files[0]));
//           }}
//           className="mb-4"
//         />

//         <div className="flex gap-3 justify-center">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 bg-gray-300 rounded-lg"
//           >
//             Cancel
//           </button>

//           <button
//             onClick={handleUpload}
//             className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
//           >
//             Upload
//           </button>
//         </div>

//         {/* 🔥 Only change: margin-top added */}
//         <button
//           onClick={() => setShowLogoutConfirm(true)}
//           className="mt-6 px-4 py-2 bg-red-500 text-white rounded-lg w-full"
//         >
//           Logout
//         </button>
//       </div>

//       {showLogoutConfirm && (
//         <LogoutConfirmModal
//           onCancel={() => setShowLogoutConfirm(false)}
//           onConfirm={handleLogout}
//         />
//       )}
//     </div>
//   );
// };

// export default ProfileModal;




import React, { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import LogoutConfirmModal from "./LogoutConfirmModal ";
import toast from "react-hot-toast";

const ProfileModal = ({ isOpen, onClose, currentUser, refreshUser }) => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();

  // IMPORTANT FIX
  useEffect(() => {
    if (currentUser?.profilePic) {
      setPreview(`http://localhost:8008${currentUser.profilePic}`);
    }
  }, [currentUser]);

  if (!isOpen) return null;

//   const handleUpload = async () => {
//     if (!image) return alert("Select image");

//     const formData = new FormData();
//     formData.append("profilePic", image);

//     try {
//       const res = await api.put("/user/updateProfilePic", formData);

//       refreshUser(res.data.user); // update navbar
//       setPreview(`http://localhost:8008${res.data.user.profilePic}`); //  instantly update modal preview
//       setImage(null);
//  onClose();
//     } catch {
//       toast.error("Upload failed");
//     }
//   };
const handleUpload = async () => {
  if (!image) return alert("Select image");

  const formData = new FormData();
  formData.append("profilePic", image);

  try {
    const res = await api.put("/user/updateProfilePic", formData);

    refreshUser(res.data.user);

    setPreview(`http://localhost:8008${res.data.user.profilePic}`);

    setImage(null);
    onClose();

  } catch {
    toast.error("Upload failed");
  }
};

  const handleLogout = async () => {
    try {
      await api.delete("/user/logout", {}, { withCredentials: true });
      localStorage.removeItem("user");
      navigate("/user/login");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-96 text-center">
        <h2 className="text-xl font-bold mb-5">Update Profile</h2>

        <div className="flex justify-center mb-5">
          <img
            src={
              preview ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt="profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500"
          />
        </div>
{/* 
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setImage(e.target.files[0]);
            setPreview(URL.createObjectURL(e.target.files[0]));
          }}
          className="mb-4"
        /> */}

        <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    setImage(e.target.files[0]); // only store image
  }}
  className="mb-4"
/>

        <div className="flex gap-3 justify-center">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleUpload}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
          >
            Upload
          </button>
        </div>

        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="mt-6 px-4 py-2 bg-red-500 text-white rounded-lg w-full"
        >
          Logout
        </button>
      </div>

      {showLogoutConfirm && (
        <LogoutConfirmModal
          onCancel={() => setShowLogoutConfirm(false)}
          onConfirm={handleLogout}
        />
      )}
    </div>
  );
};

export default ProfileModal;
