import { Outlet } from "react-router"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import 'animate.css';

const HomeLayout = () => {
  return (
    <>
      <header className="">
        <Navbar />
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="">
        <Footer />
      </footer>
    </>
  )
}

export default HomeLayout