import React from 'react'
import './Footer.css'

const Footer = () => {

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="footer">

      <div className="footer-content">

        <p className="footer-copyright">
          © 2026 Aditya Kavi
          <span>·</span>
          Built with <span className="footer-heart">♥</span>
        </p>

        <button
          className="back-to-top"
          onClick={backToTop}
        >
          ↑ Back to top
        </button>

      </div>

    </footer>
  )
}

export default Footer