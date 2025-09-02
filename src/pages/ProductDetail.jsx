import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/useCart.js";
import { useTheme } from "../context/useTheme.js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const { darkMode } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://sigmart-produk.vercel.app/")
      .then((res) => res.json())
      .then((data) => {
        const localStock = JSON.parse(localStorage.getItem("stock")) || {};
        const found = data.produk.find((p) => p.id === parseInt(id));

        if (found) {
          found.stok = localStock[found.id] ?? found.stok;
        }
        setProduct(found);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg animate-pulse">Loading produk...</p>
      </div>
    );
  }

  return (
    <div className={`p-6 flex flex-col md:flex-row gap-8 animate-fadeIn 
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`}>
      <div className="flex-1 flex justify-center">
        <img
          src={product.pict}
          alt={product.name}
          className="w-80 h-80 object-contain border rounded-lg shadow-md"
        />
      </div>

      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-gray-600 mb-4">{product.description}</p>

        <p className="text-xl font-bold text-blue-600 mb-4">
          Rp {product.price.toLocaleString()}
        </p>

        <p className="text-sm text-gray-500 mb-4">
          Stok tersedia: {product.stok}
        </p>

        <button
          onClick={() => {
            const loggedInUser = localStorage.getItem("loggedInUser");
            if (!loggedInUser) {
              toast.error("Silakan login dulu sebelum menambahkan ke keranjang!");
              navigate("/login");
              return;
            }
            addToCart(product);
            toast.success("Produk berhasil ditambahkan ke keranjang!");
          }}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition"
        >
          Tambah ke Keranjang
        </button>

      </div>
    </div>
  );
}
