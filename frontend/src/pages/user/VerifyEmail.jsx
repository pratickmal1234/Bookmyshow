import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const VerifyEmail = () => {

  const { token } = useParams();
  const navigate = useNavigate();

  const [message, setMessage] = useState("Verifying your email...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const verifyUser = async () => {
      try {

        const res = await axios.get(
          `http://localhost:8008/user/verify/${token}`
        );

        setMessage(res.data.message);

        // ✅ 2 sec pore login page e pathabe
        setTimeout(() => {
          navigate("/user/login");
        }, 2000);

      } catch (error) {

        setMessage(
          error.response?.data?.message || "Verification failed"
        );

      } finally {
        setLoading(false);
      }
    };

    verifyUser();

  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center w-[400px]">

        {loading ? (
          <>
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto mb-4"></div>
            <h2 className="text-xl font-bold">{message}</h2>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-2">
              ✅ {message}
            </h2>

            <p className="text-gray-500">
              Redirecting to login...
            </p>
          </>
        )}

      </div>
    </div>
  );
};

export default VerifyEmail;
