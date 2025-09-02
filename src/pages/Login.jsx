import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTheme } from "../context/useTheme.js";
import { useAuth } from "../context/useAuth.js";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      login(user);
      toast.success("Login berhasil!");
      navigate("/");
    } else {
      toast.error("Username atau password salah!");
    }
  };

  return (
    <div
      className={`flex justify-center items-center min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
        }`}
    >
      <form
        onSubmit={handleLogin}
        className={`p-6 rounded-xl shadow-md w-80 transition-colors duration-300 ${darkMode ? "bg-gray-800" : "bg-white"
          }`}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={`w-full border rounded-lg p-2 mt-4 
            ${darkMode
              ? "bg-gray-700 text-white placeholder-gray-400 border-gray-600 focus:ring-2 focus:ring-yellow-400"
              : "bg-white text-black placeholder-gray-500 border-gray-300 focus:ring-2 focus:ring-blue-400"
            }`}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`w-full border rounded-lg p-2 mt-4 
            ${darkMode
              ? "bg-gray-700 text-white placeholder-gray-400 border-gray-600 focus:ring-2 focus:ring-yellow-400"
              : "bg-white text-black placeholder-gray-500 border-gray-300 focus:ring-2 focus:ring-blue-400"
            }`}
          required
        />
        <button
          type="submit"
          className="w-full border p-2 mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
        >
          Login
        </button>
        <p className="text-sm mt-3 text-center">
          Belum punya akun?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-500 cursor-pointer"
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}
