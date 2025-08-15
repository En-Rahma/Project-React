import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Login() {
  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center" style={{ background: "#f4f6f9" }}>
      <div className="card shadow-lg" style={{ maxWidth: "900px", borderRadius: "20px", overflow: "hidden" }}>
        <div className="row g-0">
        
          <div className="col-md-6 d-none d-md-block">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="login visual" 
              className="img-fluid h-100"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="col-md-6 p-5">
            <h2 className="fw-bold mb-4 text-center">Welcome Back</h2>
            <form>
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input type="email" className="form-control" placeholder="Enter email" />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" placeholder="Password" />
              </div>
              <div className="d-flex justify-content-between mb-4">
                <div>
                  <input type="checkbox" id="remember" /> <label htmlFor="remember">Remember me</label>
                </div>
                <a href="#" className="text-decoration-none">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-primary w-100 py-2">Login</button>
            </form>
            <p className="text-center mt-4">
              Don't have an account? <a href="/register" className="text-decoration-none">Register</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
