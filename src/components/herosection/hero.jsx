import React from "react";
import hero from "../image/hero.jpg"
export default function HeroSection() {
  return (
    <section className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="container">
        <div className="row align-items-center">
          
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h1 style={{ fontWeight: "bold", fontSize: "3rem" }}>
              Welcome to <span style={{ color: "#ff6f61" }}>Our eCommerce</span>
            </h1>
            <p style={{ fontSize: "1.2rem", marginTop: "20px" }}>
              Discover the best deals on top-quality products, with secure
              payment, fast shipping, and a seamless shopping experience.
            </p>
            <div className="mt-4">
              <a
                href="/"
                className="btn btn-primary btn-lg me-3"
                style={{ borderRadius: "30px", padding: "10px 30px" }}
              >
                Shop Now
              </a>
              <a
                href="/"
                className="btn btn-outline-secondary btn-lg"
                style={{ borderRadius: "30px", padding: "10px 30px" }}
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src={hero}
              alt="Shopping"
              className="img-fluid rounded shadow"
            />
          </div>

        </div>
      </div>
    </section>
  );
}


