import React, { useState, useEffect } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaPhone,
  FaMoon,
  FaSun
} from "react-icons/fa";

export default function Footer() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-bs-theme",
      isDark ? "dark" : "light"
    );
  }, [isDark]);

  const iconStyle = { fontSize: "1.5rem", cursor: "pointer" };
  const linkStyle = { textDecoration: "none", fontSize: "1.1rem" };

  return (
    <footer className="py-5 mt-5 border-top" style={{ backgroundColor: isDark ? "#222" : "#f8f9fa" }}>
      <div className="container">
        <div className="row gy-4">
          
          <div className="col-md-4">
            <h3 style={{ fontWeight: "bold" }}>About Our eCommerce</h3>
            <p style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
              Welcome to our eCommerce store—your one-stop destination for
              quality products and seamless shopping. We provide secure
              payments, fast shipping, and dedicated customer support.
            </p>
            <h5 style={{ fontWeight: "bold", marginTop: "20px" }}>&copy; Rahma Sayed All rights reserved@2025</h5>
          </div>

          <div className="col-md-4">
            <h3 style={{ fontWeight: "bold" }}>Pages</h3>
            <ul className="list-unstyled mt-3">
              {["Home", "Shop", "About Us", "Contact Us", "Blog", "Card", "Profile"].map((page, index) => (
                <li key={index} className="mb-2">
                  <a href="/" style={linkStyle}>{page}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-4">
            <h3 style={{ fontWeight: "bold" }}>Contact & Social</h3>
            <div className="mt-3">
              <p>
                <FaEnvelope style={{ ...iconStyle, color: "#D44638" }} />{" "}
                <a href="mailto:enromasayed@gmail.com" style={linkStyle}>
                  enromasayed@gmail.com
                </a>
              </p>
              <p>
                <FaPhone style={{ ...iconStyle, color: "#25D366" }} />{" "}
                <span style={{ fontSize: "1.1rem" }}>01100665191</span>
              </p>
            </div>
            <div className="d-flex gap-3 mt-3">
              <a href="https://www.facebook.com/profile.php?id=61578850520904" target="_blank" style={{ color: "#1877F2" }}>
                <FaFacebookF style={iconStyle} />
              </a>
              <a href="http://www.linkedin.com/in/en-romaa-88a25a34a" target="_blank" style={{ color: "#0077B5" }}>
                <FaLinkedin style={iconStyle} />
              </a>
              <a href="https://github.com/En-Rahma" target="_blank" style={{ color: "#333" }}>
                <FaGithub style={iconStyle} />
              </a>
              <a href="https://wa.me/qr/DW67QCQ2IQXZM1" target="_blank" style={{ color: "#25D366" }}>
                <FaWhatsapp style={iconStyle} />
              </a>
            </div>
            <button
              className="btn btn-outline-secondary btn-sm mt-4"
              onClick={() => setIsDark((prev) => !prev)}
            >
              {isDark ? <><FaSun /> Light Mode</> : <><FaMoon /> Dark Mode</>}
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
