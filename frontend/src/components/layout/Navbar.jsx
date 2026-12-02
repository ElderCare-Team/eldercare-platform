
import { Link } from 'react-router-dom'
import { HeartHandshake, Menu, X } from 'lucide-react'
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-[#171A1F] text-[#F5F3EE] shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-[#087F8C] p-2">
            <HeartHandshake size={25} />
          </div>
          <span className="text-2xl font-bold">
            Elder<span className="text-[#087F8C]">Care</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="hover:text-[#087F8C]">Home</a>
          <a href="#services" className="hover:text-[#087F8C]">Services</a>
          <a href="#about" className="hover:text-[#087F8C]">About Us</a>
          <a href="#contact" className="hover:text-[#087F8C]">Contact</a>

          <Link
            to="/login"
            className="rounded-lg border border-[#087F8C] px-5 py-2 hover:bg-[#087F8C]"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-[#087F8C] px-5 py-2 font-semibold hover:bg-[#066b76]"
          >
            Get Started
          </Link>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-4 border-t border-gray-700 px-6 py-5 md:hidden">
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
          <Link
            to="/register"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg bg-[#087F8C] px-4 py-2 text-center"
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar
