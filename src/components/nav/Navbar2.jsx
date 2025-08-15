
import React from "react";
import { FiSearch, FiHeadphones, FiChevronDown } from "react-icons/fi";
import "./Navbar.css";

export default function SearchHeader() {
  return (
    <header className="px-header">
      <div className="px-container">
        <div className="px-logo">
          <div className="px-logo-mark">
            <span className="px-logo-dot" />
          </div>
          <span className="px-logo-text">Pixio</span>
        </div>

        <div className="px-search-wrap">
          <div className="px-search">
            <button className="px-cat-btn" type="button" aria-label="All Categories">
              <span>All Categories</span>
              <FiChevronDown className="px-icon" />
            </button>

            <div className="px-divider" />

            <input
              className="px-input"
              placeholder="Search for products"
              aria-label="Search"
            />

            <button className="px-search-btn" type="button" aria-label="Search">
              <FiSearch className="px-icon" />
            </button>
          </div>
        </div>

        <div className="px-support">
          <div className="px-support-icon">
            <FiHeadphones />
          </div>
          <div className="px-support-text">
            <div className="px-support-title">24/7 SUPPORT</div>
            <div className="px-support-phone">+123 456 789</div>
          </div>
        </div>
      </div>
    </header>
  );
}
