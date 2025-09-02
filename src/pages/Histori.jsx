import { useTheme } from "../context/useTheme";

export default function History() {
    const { darkMode } = useTheme();
    const history = JSON.parse(localStorage.getItem("history")) || [];
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    const userHistory = history.filter((h) => h.user === user?.username);

    return (
        <div
            className={`p-6 min-h-screen ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-black"
                }`}
        >
            <h2 className="text-2xl font-bold mb-6">Histori Belanja</h2>

            {userHistory.length === 0 ? (
                <p className="text-gray-500">Belum ada histori belanja.</p>
            ) : (
                <div className="space-y-4">
                    {userHistory.map((h, idx) => (
                        <div
                            key={idx}
                            className={`p-4 rounded-lg shadow-md ${darkMode ? "bg-gray-800" : "bg-white"
                                }`}
                        >
                            <p className="font-semibold mb-2">Tanggal: {h.date}</p>
                            <ul className="list-disc pl-5 text-sm">
                                {h.items.map((item) => (
                                    <li key={item.id}>
                                        {item.name} x {item.qty} = Rp{" "}
                                        {(item.price * item.qty).toLocaleString()}
                                    </li>
                                ))}
                            </ul>
                            <p className="font-bold mt-2 text-blue-500">
                                Total: Rp {h.total.toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
