import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import img from "../image/logo.jpg"
export default function Profile() {
  return (
    <div className="container my-5">
      <div className="row">

        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="text-center p-4">
              <img
                src={img}
                alt="User"
                className="rounded-circle mb-3"
                width="100"
                height="100"
              />
              <h5 className="mb-0">Rahma Sayed</h5>
              <small className="text-muted">My Account</small>
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">Dashboard</li>
              <li className="list-group-item">Orders</li>
              <li className="list-group-item">Downloads</li>
              <li className="list-group-item">Return Request</li>
              <li className="list-group-item fw-bold bg-light">Account Settings</li>
              <li className="list-group-item">Profile</li>
              <li className="list-group-item">Address</li>
              <li className="list-group-item">Shipping Methods</li>
              <li className="list-group-item">Payment Methods</li>
              <li className="list-group-item">Review</li>
            </ul>
          </div>
        </div>

        
        <div className="col-md-9">
          <div className="card shadow-sm border-0 p-4">
            <h4 className="mb-4">Account Profile</h4>
            <form>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">First Name</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Last Name</label>
                  <input type="text" className="form-control" />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-control" />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">New Password</label>
                  <input type="password" className="form-control" />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Confirm New Password</label>
                  <input type="password" className="form-control" />
                </div>
              </div>

              <div className="form-check mb-3">
                <input type="checkbox" className="form-check-input" id="newsletter" />
                <label className="form-check-label" htmlFor="newsletter">
                  Subscribe me to Newsletter
                </label>
              </div>

              <button type="submit" className="btn btn-danger px-4">Update Profile</button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
