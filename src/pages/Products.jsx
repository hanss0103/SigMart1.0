import { useEffect, useState } from "react";
import { useCart } from "../context/useCart.js";
import { Link, useNavigate } from "react-router-dom";
import { useFilter } from "../context/useFilter.js";
import { useTheme } from "../context/useTheme.js";
import { toast } from "react-toastify";


// Komponen Pagination
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex justify-center mt-8 space-x-2">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition-colors"
      >
        Previous
      </button>

      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`px-4 py-2 rounded-lg transition-colors ${currentPage === number
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
        >
          {number}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition-colors"
      >
        Next
      </button>
    </div>
  );
};

const Products = () => {
  const [data, setData] = useState([]);
  const { addToCart } = useCart();
  const { search, category } = useFilter();
  const { darkMode } = useTheme();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    fetch("https://sigmart-produk.vercel.app/")
      .then((res) => res.json())
      .then((json) => setData(json.produk))
      .catch((err) => console.error(err));
  }, []);

  // filter data berdasarkan search & category
  const filteredData = data.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      category === "Semua" ? true : item.category === category;
    return matchSearch && matchCategory;
  });

  // pagination logic
  const totalPages = Math.ceil(filteredData.length / productsPerPage);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredData.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  // Scroll ke atas tiap kali ganti halaman
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <div
      className={`p-6 min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
    >
      <h2 className="text-2xl font-bold mb-6">Daftar Produk</h2>

      {currentProducts.length === 0 ? (
        <p className="text-gray-500">Produk tidak ditemukan.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5">
            {currentProducts.map((item, index) => (
              <div
                key={item.id}
                className={`border rounded-xl p-3 shadow-sm hover:shadow-xl hover:scale-105 transition-transform duration-300 animate-fadeIn ${darkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                  }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.pict}
                    alt={item.name}
                    className="w-full h-32 object-contain mb-3 transition-transform duration-300 hover:scale-110"
                  />
                  <h3
                    className={`text-sm font-semibold line-clamp-2 ${darkMode
                        ? "hover:text-yellow-300"
                        : "hover:text-blue-600"
                      }`}
                  >
                    {item.name}
                  </h3>
                </Link>
                <p className="text-blue-600 font-bold mt-2 text-sm">
                  Rp {item.price.toLocaleString()}
                </p>
                <button
                  onClick={() => {
                    const loggedInUser = localStorage.getItem("loggedInUser");
                    if (!loggedInUser) {
                      toast.error("Silakan login dulu sebelum menambahkan ke keranjang!");
                      navigate("/login");
                      return;
                    }
                    addToCart(item);
                    toast.success("Produk berhasil ditambahkan ke keranjang!");
                  }}
                  className={`mt-2 w-full py-1.5 px-3 rounded-md text-sm transition ${darkMode
                      ? "bg-yellow-400 hover:bg-yellow-300 text-black"
                      : "bg-blue-500 hover:bg-blue-600 text-white"
                    }`}
                >
                  Tambah ke Keranjang
                </button>
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </>
      )}
    </div>
  );
};

export default Products;
