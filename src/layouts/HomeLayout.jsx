import { Outlet } from "react-router"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const HomeLayout = () => {
  return (
    <>
      <header className="">
        <Navbar />
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mt-160">
        {/* <Footer /> */}
      </footer>
    </>
  )
}

export default HomeLayout