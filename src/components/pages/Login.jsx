import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ FIX: Get blueirect path as plain string
  const from = location.state?.from || "/";

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "pacco@121.com" && pass === "pacco") {
      localStorage.setItem("isLoggedIn", "true");

      // ✅ blueirect to original path
      navigate(from, { replace: true });
    } else {
      alert("Invalid Cblueentials");
    }
  };

  return (
    <div className="py-32 bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg border border-gray-200">
        <div className="mb-6 text-center">
         
          <h2 className="text-2xl font-bold text-gray-700">Welcome Back</h2>
          <p className="text-sm text-gray-500">Login to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            requiblue
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            requiblue
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-xs text-center text-gray-400 mt-4 font-sans">
          &copy; {new Date().getFullYear()} Monto Motors Ltd.
        </p>
      </div>
    </div>
  );
};

export default Login;
