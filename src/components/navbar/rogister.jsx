import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Register() {
  return (
    <div className="container my-5">
      <div className="row shadow-lg rounded-4 overflow-hidden">

        
        <div className="col-md-6 p-0">
          <img
            src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45"
            alt="Register"
            className="img-fluid h-100"
            style={{ objectFit: "cover", minHeight: "100%" }}
          />
        </div>

        <div className="col-md-6 bg-white p-5">
          <h2 className="fw-bold mb-4 text-center text-primary">Create Your Account</h2>
          <form>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" placeholder="Enter your name" />
            </div>
            <div className="mb-3">
              <label className="form-label">Email address</label>
              <input type="email" className="form-control" placeholder="Enter your email" />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" placeholder="Enter your password" />
            </div>
            <button type="submit" className="btn btn-primary w-100 fw-bold">Register</button>
          </form>
          <p className="text-center mt-4">
            Already have an account?{" "}
            <a href="/login" className="fw-bold text-primary">Login</a>
          </p>
        </div>

      </div>
    </div>
  );
}
