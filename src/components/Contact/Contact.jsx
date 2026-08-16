import React, { useState } from 'react'
import './Contact.css'

import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'

import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

const Contact = () => {

  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)

  const onSubmit = async (event) => {

    event.preventDefault()

    // Get the actual form
    const form = event.currentTarget

    setLoading(true)
    setResult("")

    // Collect form data
    const formData = new FormData(form)

    try {

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData
        }
      )

      const data = await response.json()

      console.log("Web3Forms response:", data)

      if (data.success) {

        // CLEAR ALL FORM FIELDS
        form.reset()

        // SHOW SUCCESS TOAST
        setResult("success")

        // Automatically remove toast after 5 seconds
        setTimeout(() => {
          setResult("")
        }, 5000)

      } else {

        setResult("error")

      }

    } catch (error) {

      console.error("Form submission error:", error)

      setResult("error")

    } finally {

      setLoading(false)

    }
  }


  return (
    <div id="contact" className="contact">


      {/* ================= TITLE ================= */}

      <div className="contact-title">

        <h1>Get In Touch</h1>

        <img
          src={theme_pattern}
          alt=""
        />

      </div>


      {/* ================= CONTACT SECTION ================= */}

      <div className="contact-section">


        {/* ================= LEFT SIDE ================= */}

        <div className="contact-left">

          <h2>Let's talk</h2>

          <p className="contact-description">
            I'm currently available to take on new projects, so feel free to
            send me a message about anything that you want me to work on.
            You can contact anytime.
          </p>


          {/* ================= EMAIL ================= */}

          <div className="contact-info">

            <img
              src={mail_icon}
              alt="Email"
            />

            <p>
              aadityakavi28@gmail.com
            </p>

          </div>


          {/* ================= PHONE ================= */}

          <div className="contact-info">

            <img
              src={call_icon}
              alt="Phone"
            />

            <p>
              +91 8279834354
            </p>

          </div>


          {/* ================= LOCATION ================= */}

          <div className="contact-info">

            <img
              src={location_icon}
              alt="Location"
            />

            <p>
              Dehradun, Uttarakhand
            </p>

          </div>


          {/* ================= SOCIAL LINKS ================= */}

          <div className="social-section">

            <p className="social-title">
              CONNECT WITH ME
            </p>


            <div className="social-links">


              {/* GITHUB */}

              <a
                href="https://github.com/aadityakavi28-spec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-icon"
              >
                <FaGithub />
              </a>


              {/* LINKEDIN */}

              <a
                href="https://www.linkedin.com/in/aditya-kavi-195498335"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-icon"
              >
                <FaLinkedin />
              </a>


              {/* LEETCODE */}

              <a
                href="https://leetcode.com/u/aAakaditya/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="social-icon"
              >
                <SiLeetcode />
              </a>

            </div>

          </div>

        </div>


        {/* ================= RIGHT SIDE FORM ================= */}

        <form
          onSubmit={onSubmit}
          className="contact-right"
        >

          {/* ================= ACCESS KEY ================= */}

          <input
            type="hidden"
            name="access_key"
            value="33fd4de4-b256-4f9b-a1cb-aa5a73666ab4"
          />


          {/* ================= NAME ================= */}

          <div className="input-group">

            <label>Your Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
            />

          </div>


          {/* ================= EMAIL ================= */}

          <div className="input-group">

            <label>Your Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />

          </div>


          {/* ================= MESSAGE ================= */}

          <div className="input-group">

            <label>
              Write your message here
            </label>

            <textarea
              name="message"
              rows="8"
              placeholder="Enter your message"
              required
            />

          </div>


          {/* ================= SEND BUTTON ================= */}

          <button
            type="submit"
            className="contact-submit"
            disabled={loading}
          >

            {loading ? "Sending..." : "Send Message"}

            {!loading && (
              <span>→</span>
            )}

          </button>

        </form>

      </div>


      {/* ================= SUCCESS TOAST ================= */}

      {result === "success" && (

        <div className="contact-toast">

          <div className="toast-icon">
            ✓
          </div>


          <div className="toast-content">

            <strong>
              Message sent successfully!
            </strong>

            <span>
              Thanks for reaching out. I'll get back to you soon.
            </span>

          </div>


          <button
            type="button"
            className="toast-close"
            onClick={() => setResult("")}
          >
            ×
          </button>

        </div>

      )}


      {/* ================= ERROR TOAST ================= */}

      {result === "error" && (

        <div className="contact-toast error-toast">

          <div className="toast-icon error-icon">
            !
          </div>


          <div className="toast-content">

            <strong>
              Message could not be sent
            </strong>

            <span>
              Please try again in a moment.
            </span>

          </div>


          <button
            type="button"
            className="toast-close"
            onClick={() => setResult("")}
          >
            ×
          </button>

        </div>

      )}

    </div>
  )
}

export default Contact