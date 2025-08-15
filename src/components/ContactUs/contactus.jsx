import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaPhone, FaEnvelope, FaFacebook, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";

export default function ContactUs() {
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">📩 Contact Us</h2>
      <p className="text-center mb-5 text-muted">
        We'd love to hear from you! Fill out the form below or reach us through our social media channels.
      </p>

      <div className="row g-5">
        <div className="col-lg-6">
          <form className="shadow p-4 rounded bg-light">
            <div className="mb-3">
              <label className="form-label">Your Name</label>
              <input type="text" className="form-control" placeholder="Enter your name" />
            </div>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" placeholder="Enter your email" />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows="4" placeholder="Write your message"></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>

        <div className="col-lg-6">
          <div className="shadow p-4 rounded bg-light">
            <h4 className="fw-bold mb-3">Get In Touch</h4>
            <p className="mb-2"><FaPhone className="text-primary me-2" /> 01144280427</p>
            <p className="mb-2"><FaEnvelope className="text-danger me-2" /> enromasayed@gmail.com</p>

            <h5 className="fw-bold mt-4">Follow Me</h5>
            <div className="d-flex gap-3 mt-2">
              <a href="https://www.facebook.com/profile.php?id=61578850520904" target="_blank" rel="noreferrer">
                <FaFacebook size={30} className="text-primary" />
              </a>
              <a href="https://wa.me/qr/DW67QCQ2IQXZM1" target="_blank" rel="noreferrer">
                <FaWhatsapp size={30} className="text-success" />
              </a>
              <a href="http://www.linkedin.com/in/en-romaa-88a25a34a" target="_blank" rel="noreferrer">
                <FaLinkedin size={30} className="text-primary" />
              </a>
              <a href="https://github.com/En-Rahma" target="_blank" rel="noreferrer">
                <FaGithub size={30} className="text-dark" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
