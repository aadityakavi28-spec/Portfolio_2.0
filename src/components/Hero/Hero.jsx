import React from 'react'
import './Hero.css'

import resume from '../../assets/Aditya_Kavi_Resume.pdf'

const Hero = () => {
  return (
    <div id="home" className="hero">

      <h3>Hello! I'm</h3>

      <h1>
        <span className="gradient-text">Aditya</span> Kavi
      </h1>

      <div className="hero-line"></div>

      <p>
        Computer Science Undergraduate | Web Developer | Problem Solver
      </p>

      <div className="hero-action">

        {/* DOWNLOAD RESUME */}

        <a
          href={resume}
          download="Aditya_Kavi_Resume.pdf"
          className="hero-resume"
        >
          View Resume
        </a>


        {/* GO TO CONTACT */}

        <a
          href="#contact"
          className="hero-connect"
        >
          Get In Touch
        </a>

      </div>

    </div>
  )
}

export default Hero