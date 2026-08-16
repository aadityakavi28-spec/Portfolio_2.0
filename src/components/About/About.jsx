import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/About-imagee.JPEG'

const About = () => {
  return (
    <div id='about' className="about">

      {/* TITLE */}
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="" />
      </div>

      {/* MAIN SECTION */}
      <div className="about-section">

        {/* LEFT IMAGE */}
        <div className="about-left">
          <img src={profile_img} alt="profile" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-right">

          {/* PARAGRAPH */}
          <div className="about-para">
            <p>
            I'm a passionate developer with a knack for building clean, efficient, and user-friendly applications.              </p>

            <p>
            I love exploring new technologies and solving complex problems with creative solutions.            </p>
          </div>

          {/* SKILLS */}
          <div className="about-skills">
            <div className="about-skill">
              <p>Backend</p>
              <hr style={{ width: '50%' }} />
            </div>

            <div className="about-skill">
              <p>Java</p>
              <hr style={{ width: '70%' }} />
            </div>

            <div className="about-skill">
              <p>Frontend</p>
              <hr style={{ width: '60%' }} />
            </div>

            <div className="about-skill">
              <p>React JS</p>
              <hr style={{ width: '50%' }} />
            </div>
          </div>

        </div>
      </div>

      {/* ACHIEVEMENTS (IMPORTANT: OUTSIDE section) */}
      <div className="about-achievements">

        <div className="about-achivement">
          <h1>5+</h1>
          <p>Projects Built</p>
        </div>

        <hr />

        <div className="about-achivement">
          <h1>150+</h1>
          <p>DSA Problems Solved</p>
        </div>

        <hr />

        <div className="about-achivement">
          <h1>8.7</h1>
          <p>CGPA</p>
        </div>

        <hr />

        <div className="about-achivement">
          <h1>8+</h1>
          <p>Technologies Learned</p>
        </div>

      </div>

    </div>
  )
}

export default About