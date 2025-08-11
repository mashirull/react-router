import React from 'react'
import "./../global.css"

const Contact = () => {
  return (
    <div className= 'contact-container'>
        <h2>Contact Information</h2>
      <div className="contact-list">
        <div className="contact-row">
          <span className="contact-label">Address:</span>
          <span className="contact-value">Palamu, Jharkhand, India</span>
        </div>
        <div className="contact-row">
          <span className="contact-label">Email:</span>
          <span className="contact-value">mashirulhaque@email.com</span>
        </div>
        <div className="contact-row">
          <span className="contact-label">Phone:</span>
          <span className="contact-value">+91 98765 43210</span>
        </div>
      </div>
    </div>
  )
}

export default Contact