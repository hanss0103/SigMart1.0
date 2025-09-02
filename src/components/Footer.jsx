import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src="carrt.png" alt="Logo" className="w-10 h-10" />
          <h2 className="text-xl font-bold text-white tracking-wide">SigMart</h2>
        </div>

        <nav className="flex gap-6 text-sm font-medium">
          <a href="#" className="hover:text-yellow-400 transition duration-300">
            Tentang Kami
          </a>
          <a href="#" className="hover:text-yellow-400 transition duration-300">
            Kontak
          </a>
          <a href="#" className="hover:text-yellow-400 transition duration-300">
            Kebijakan Privasi
          </a>
        </nav>

        <div className="flex gap-5 text-lg">
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 hover:drop-shadow-[0_0_6px_#ec4899] transform hover:scale-110 transition duration-300"
          >
            <FaInstagram />
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 hover:drop-shadow-[0_0_6px_#9ca3af] transform hover:scale-110 transition duration-300"
          >
            <FaGithub />
          </a>
          <a
            href="https://facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 hover:drop-shadow-[0_0_6px_#3b82f6] transform hover:scale-110 transition duration-300"
          >
            <FaFacebook />
          </a>
        </div>
      </div>

      <p className="text-center text-xs text-gray-500 py-4 border-t border-gray-800">
        © {new Date().getFullYear()} SigMart. All rights reserved.
      </p>
    </footer>
  );
}
