import { Outlet } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"

function App() {

  return (
    <>
      <main>
        <Header />
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Outlet />
        </div>
        <Footer />
      </main>
    </>
  )
}

export default App
