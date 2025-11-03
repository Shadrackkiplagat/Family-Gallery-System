import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import sunset2 from '../assets/sunset2.jpg'
import { Link, Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Login3 = () => {
  const [showReset, setShowReset] = useState(false)
  const [username, setUserName]  = useState(''); 
  const [password, setPassword] = useState('')
  const Navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost/FamilyGallery/Backend/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password
        }),
      });

      const data = await res.json();
      console.log(data);

      if (data.status === "success") {
        localStorage.setItem("user", JSON.stringify(data.user));

        if (data.user.role === "admin") {
          alert("Welcome Admin!");
          Navigate("/admin-dashboard");
        } else {
          alert("Welcome " + data.user.username);
          Navigate("/user-dashboard");
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to connect to server.");
    }
  };

  return (
    <div
      className="relative h-screen flex bg-cover bg-center items-center justify-center"
      style={{ backgroundImage: `url(${sunset2})` }}
    >
      <AnimatePresence mode="wait">
        {!showReset ? (
          // --- Login Card ---
          <motion.div
            key="login"
            initial={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="relative z-10 bg-black/50 shadow-2xl rounded-2xl p-8 w-[400px] border border-white/50"
          >
            <h2 className="text-3xl font-semibold text-white text-center mb-8 drop-shadow-md">
              Welcome Back
            </h2>

            <form onSubmit={handleLogin} className="flex flex-col space-y-5">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUserName(e.target.value)}
                className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
              />

              <p className="text-sm text-white mt-2 cursor-pointer">
                Forgot Password?{' '}
                <span
                  className="text-blue-300 hover:underline cursor-pointer"
                  onClick={() => setShowReset(true)}
                >
                  Click Here
                </span>
              </p>

              <button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 rounded-md transition transform hover:scale-105"
              >
                Login
              </button>
            </form>

            <p className="text-sm text-gray-200 mt-6 text-center">
              Don’t have an account?{' '}
              <span className="text-blue-300 hover:underline cursor-pointer">
                <Link to="/register">Register</Link>
              </span>
            </p>
          </motion.div>
        ) : (
          // --- Reset Password Card ---
          <motion.div
            key="reset"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="relative z-10 bg-black/50 shadow-2xl rounded-2xl p-8 w-[400px] border border-white/50"
          >
            <h2 className="text-3xl font-semibold text-white text-center mb-8 drop-shadow-md">
              Reset Password
            </h2>

            <form className="flex flex-col space-y-5">
              <input
                type="email"
                placeholder="Enter your email"
                className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 rounded-md transition transform hover:scale-105"
              >
                Send Reset Link
              </button>
            </form>

            <p className="text-sm text-gray-200 mt-6 text-center cursor-pointer">
              Remembered your password?{' '}
              <span
                className="text-blue-300 hover:underline"
                onClick={() => setShowReset(false)}
              >
                Back to Login
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Login3
