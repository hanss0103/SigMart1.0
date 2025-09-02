import { useNavigate, Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/useCart.js";
import { useFilter } from "../context/useFilter.js";
import { useTheme } from "../context/useTheme.js";
import { useAuth } from "../context/useAuth.js";
import { useState } from "react";

export default function Header() {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { search, setSearch, category, setCategory } = useFilter();
  const { darkMode, setDarkMode } = useTheme();
  const { user } = useAuth();
  const [searchTemp, setSearchTemp] = useState(search);

  const categories = [
    "Semua",
    "Kebutuhan Dapur",
    "Minuman",
    "Makanan",
    "Personal Care",
    "Kebutuhan Ibu & Anak",
    "Produk Segar & Beku",
    "Kebutuhan Kesehatan",
    "Kebutuhan Rumah",
  ];

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setSearch(searchTemp);
    }
  };

  return (
    <header
      className={`${darkMode ? "bg-gray-800" : "bg-gradient-to-r from-blue-700 to-indigo-800"
        } text-white shadow-lg sticky top-0 z-50 transition-colors`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-4 gap-4">
        <img className="w-10 h-10" src="carrt.png" alt="" />
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-bold cursor-pointer hover:text-yellow-300 transition duration-300"
        >
          SigMart
        </h1>

        <div className="flex w-full max-w-2xl items-center gap-2">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSearch("");        
              setSearchTemp("");    
            }}
            className="w-40 px-3 py-2 rounded-lg text-black outline-none focus:ring-2 focus:ring-yellow-400 shadow-md bg-white"
          >

            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={searchTemp}
            onChange={(e) => setSearchTemp(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="🔍 Tekan Enter untuk mencari..."
            className="flex-1 px-4 py-2 rounded-lg text-black outline-none focus:ring-2 focus:ring-yellow-400 shadow-md bg-white"
          />
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-6 font-medium">
          <button
            onClick={() => navigate("/")}
            className="hover:text-yellow-300 transition duration-300"
          >
            Produk
          </button>
          <Link
            to="/profile"
            className="hover:text-yellow-300 transition duration-300"
          >
            Profil
          </Link>

          {/* 🔥 Login vs Histori */}
          {!user ? (
            <Link to="/login" className="hover:text-yellow-300">Login</Link>
          ) : (
            <Link to="/history" className="hover:text-yellow-300">Histori</Link>
          )}

          {/* Cart */}
          <Link
            to="/cart"
            className="relative hover:text-yellow-300 transition duration-300"
          >
            <ShoppingCart className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 px-3 py-1 rounded-lg bg-yellow-400 text-black font-bold hover:bg-yellow-300 transition"
          >
            {darkMode ? "🌙" : "🌞"}
          </button>
        </nav>
      </div>
    </header>
  );
}
