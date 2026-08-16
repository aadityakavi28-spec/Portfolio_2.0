import React, { useState, useEffect } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import underline from '../../assets/nav_underline.svg'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const links = [
  { id: "home",     label: "Home" },
  { id: "about",    label: "About" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact",  label: "Contact" },
]

const Navbar = () => {
  const [menu, setMenu] = useState("home")
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  /* shrink navbar on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  /* lock body scroll + close on Escape */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""

    const onKey = (e) => e.key === "Escape" && setIsOpen(false)
    window.addEventListener("keydown", onKey)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [isOpen])

  const handleNavClick = (id) => {
    setMenu(id)
    setIsOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

      <a href="#home" className="nav-logo" onClick={() => handleNavClick("home")}>
        <img src={logo} alt="Aditya Kavi" />
      </a>

      {/* hamburger */}
      <button
        className="nav-mob-open"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
      >
        <img src={menu_open} alt="" />
      </button>

      {/* overlay */}
      <div
        className={`nav-overlay ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(false)}
      />

      <ul className={`nav-menu ${isOpen ? "active" : ""}`}>

        <button
          className="nav-mob-close"
          onClick={() => setIsOpen(false)}
          aria-label="Close menu"
        >
          <img src={menu_close} alt="" />
        </button>

        {links.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={menu === id ? "active-link" : ""}
              onClick={() => handleNavClick(id)}
            >
              <p>{label}</p>
              {menu === id && <img src={underline} alt="" />}
            </a>
          </li>
        ))}

        {/* CTA inside drawer on mobile */}
        
      </ul>

      <a href="#contact" className="nav-connect" onClick={() => setMenu("contact")}>
        Connect With Me
      </a>
    </nav>
  )
}

export default Navbar