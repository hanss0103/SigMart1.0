import { useCart } from "../context/useCart.js";
import { useTheme } from "../context/useTheme.js";
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import { useAuth } from "../context/useAuth.js";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, addToCart, decreaseQty, removeFromCart, clearCart } = useCart();
  const { darkMode } = useTheme();
  const [payment, setPayment] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleCheckout = () => {
    if (!user) {
      toast.error("Anda harus login terlebih dahulu!");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      toast.error("Keranjang masih kosong!");
      return;
    }

    if (!payment) {
      toast.error("Masukkan nominal pembayaran!");
      return;
    }

    if (parseInt(payment) < total) {
      toast.error("Nominal pembayaran kurang!");
      return;
    }

    let localStock = JSON.parse(localStorage.getItem("stock")) || {};
    cart.forEach((item) => {
      const currentStock = localStock[item.id] ?? item.stok ?? 0;
      localStock[item.id] = Math.max(currentStock - item.qty, 0);
    });
    localStorage.setItem("stock", JSON.stringify(localStock));

    let history = JSON.parse(localStorage.getItem("history")) || [];
    history.push({
      user: user.username,
      items: cart,
      total,
      date: new Date().toLocaleString(),
    });
    localStorage.setItem("history", JSON.stringify(history));

    toast.success("Checkout berhasil!");
    clearCart();
    setPayment("");
  };

  return (
    <div
      className={`p-6 min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-black"
        }`}
    >
      <h2 className="text-2xl font-bold mb-4">Keranjang Belanja</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Keranjang masih kosong</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className={`flex items-center justify-between shadow-md rounded-lg p-4 transition 
                ${darkMode
                  ? "bg-gray-800 text-white"
                  : "bg-white text-black"
                }`}
            >
              <div>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-gray-400">
                  Rp {item.price.toLocaleString()} x {item.qty}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className={`px-3 py-1 rounded ${darkMode
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-gray-200 hover:bg-gray-300"
                    }`}
                >
                  -
                </button>
                <span className="px-2">{item.qty}</span>
                <button
                  onClick={() => addToCart(item)}
                  className={`px-3 py-1 rounded ${darkMode
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-gray-200 hover:bg-gray-300"
                    }`}
                >
                  +
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-3 px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center border-t pt-4">
            <h3 className="text-xl font-bold">Total:</h3>
            <p className="text-xl font-bold text-blue-600">
              Rp {total.toLocaleString()}
            </p>
          </div>

          <input
            type="number"
            placeholder="Masukkan nominal pembayaran"
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className={`w-full border rounded-lg p-2 mt-4 
              ${darkMode
                ? "bg-gray-700 text-white placeholder-gray-400 border-gray-600 focus:ring-2 focus:ring-yellow-400"
                : "bg-white text-black placeholder-gray-500 border-gray-300 focus:ring-2 focus:ring-blue-400"
              }`}
          />

          <button
            onClick={handleCheckout}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg mt-2 transition"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
