import React, { useState } from "react";
import { motion } from "framer-motion";
import sunset2 from "../assets/sunset2.jpg";
import { Link, Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Register = () => {
  // ✅ Step 1: Create state for inputs
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  // ✅ Step 2: Handle form submission
  const handleRegister = async (e) => {
    e.preventDefault();

    // Log what is being sent to backend
    console.log("Sending to backend:", { username, email, password });

    try {
      const res = await fetch("http://localhost/FamilyGallery/Backend/register.php", {
        method: "POST",
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      const data = await res.json();
      console.log("Backend response:", data);

      if (data.status === "success") {
        alert("Registered successfully!");
        navigate("/login");
      } else {
        alert(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Error communicating with backend:", error);
    }
  };

  return (
    <div
      className="relative h-screen flex bg-cover bg-center items-center justify-center"
      style={{ backgroundImage: `url(${sunset2})` }}
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="relative z-10 bg-black/50 shadow-2xl rounded-2xl p-8 w-[400px] border border-white/50"
      >
        <h2 className="text-3xl font-semibold text-white text-center mb-8 drop-shadow-md">
          Create Account
        </h2>

        {/* ✅ Step 3: Call handleRegister on submit */}
        <form onSubmit={handleRegister} className="flex flex-col space-y-5">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 rounded-md transition transform hover:scale-105"
          >
            Register
            
          </button>

          <p className="text-sm text-white text-center mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-300 hover:underline cursor-pointer">
              Login
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Register;
