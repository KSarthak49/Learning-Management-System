import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import RoleToggle from "../components/Auth/RoleToggle";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

const Login = () => {
  // "student", "instructor", or "admin"
  const [roleMode, setRoleMode] = useState("student"); 
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const result = login(email, password);

    if (result.success) {
      // Redirect based on the REAL role from the user account
      if (result.role === "student") {
        navigate("/dashboard");
      } else if (result.role === "instructor") {
        navigate("/instructor/courses");
      } else if (result.role === "admin") {
        navigate("/admin/dashboard");
      }
    } else {
      setError(result.message);
    }
  };

  // Helper to pre-fill credentials for testing
  const fillCredentials = (type) => {
    if (type === "student") {
      setEmail("student@lms.com");
      setPassword("123");
      setRoleMode("student");
    } else if (type === "instructor") {
      setEmail("instructor@lms.com");
      setPassword("123");
      setRoleMode("instructor");
    } else if (type === "admin") {
      setEmail("admin@lms.com");
      setPassword("123");
      setRoleMode("admin"); // <--- Updated to set role as 'admin'
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center transition-colors duration-300 bg-gray-50 dark:bg-gray-900">
      
      <div className="max-w-md w-full rounded-2xl shadow-xl p-8 transform transition-all border bg-white border-gray-100 dark:bg-gray-800 dark:border-gray-700">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400">
            <LockOutlinedIcon />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome Back</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Login to access your dashboard</p>
        </div>

        {/* Toggle UI */}
        {/* Note: If RoleToggle only supports student/instructor, this might appear with neither selected, which is fine for Admin */}
        <RoleToggle role={roleMode} setRole={setRoleMode} />

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm text-center border border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-lg border outline-none transition-all border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-indigo-400"
              placeholder="name@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-lg border outline-none transition-all border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-indigo-400"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full font-bold py-3 rounded-lg transition-all transform hover:scale-[1.02] shadow-lg bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            Login
          </button>
        </form>

        {/* --- TESTING SHORTCUTS --- */}
        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
          <p className="text-xs text-center text-gray-400 mb-3 uppercase font-bold tracking-wider">
            Development Shortcuts
          </p>
          <div className="flex gap-3 justify-center">
            <button 
              onClick={() => fillCredentials('student')}
              className="text-xs bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 dark:text-gray-300"
            >
              Fill Student
            </button>
            <button 
              onClick={() => fillCredentials('instructor')}
              className="text-xs bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 dark:text-gray-300"
            >
              Fill Instructor
            </button>
            <button 
              onClick={() => fillCredentials('admin')}
              className="text-xs bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 border border-red-100 dark:border-red-900/30 px-3 py-1 rounded hover:bg-red-100 dark:hover:bg-red-900/40"
            >
              Fill Admin
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold cursor-pointer hover:underline text-indigo-600 dark:text-indigo-400"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;