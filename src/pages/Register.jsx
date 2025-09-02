import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useTheme } from "../context/useTheme.js";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const handleRegister = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find(
      (user) => user.username === username || user.email === email
    );
    if (userExists) {
      toast.error("Username atau email sudah terdaftar!");
      return;
    }

    const newUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    toast.success("Registrasi berhasil! Silakan login.");
    navigate("/login");
  };

  return (
    <div
      className={`flex justify-center items-center min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
        }`}
    >
      <form
        onSubmit={handleRegister}
        className={`p-6 rounded-xl shadow-md w-80 transition-colors duration-300 ${darkMode ? "bg-gray-800" : "bg-white"
          }`}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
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
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          Register
        </button>
        <p className="text-sm mt-3 text-center">
          Sudah punya akun?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-500 cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
