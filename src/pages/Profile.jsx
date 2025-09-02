import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/useTheme.js";
import { useAuth } from "../context/useAuth.js";
import { useCart } from "../context/useCart.js";

export default function Profile() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const { user, logout } = useAuth();
  const { handleLogout } = useCart();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  const logoutClick = () => {
    logout();
    handleLogout();
    navigate("/login");
  };

  return (
    <div
      className={`p-6 min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
        }`}
    >
      <h2 className="text-2xl font-bold mb-6">Profil Saya</h2>
      <div
        className={`shadow-md rounded-lg p-6 transition-colors duration-300 ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
          }`}
      >
        <p className="mb-4">
          <span className="font-semibold">Username:</span> {user.username}
        </p>
        <p className="mb-4">
          <span className="font-semibold">Email:</span> {user.email}
        </p>

        <button
          onClick={logoutClick}
          className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
