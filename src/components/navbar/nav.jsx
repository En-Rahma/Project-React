import { Link } from "react-router-dom";

import { HashLink } from 'react-router-hash-link';
import "../navbar/nav.css"
import logo from "../image/loogo.webp"


import 'boxicons/css/boxicons.min.css';

export default function Navbar(){
    return(
        <>
        
    <nav className="navbar navbar-expand-lg">
    <div className="container  parinttt">
      <img src={logo} alt="" />

    <button className="navbar-toggler "  type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon  "  ></span>
    </button>
    <button
  className="navbar-toggler custom-toggler"
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#navbarSupportedContent"
  aria-controls="navbarSupportedContent"
  aria-expanded="false"
  aria-label="Toggle navigation"
>
  <span className="navbar-toggler-icon"></span>
</button>

    <div className="collapse navbar-collapse " id="navbarSupportedContent">
      <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fs-5">
        <li className="nav-item">
          <Link className="nav-link " aria-current="page" to="/">Home</Link>
        </li>

            <li className="nav-item">
          <Link className="nav-link " aria-current="page" to="/shppage">Shop</Link>
        </li>
        <li className="nav-item">
          <HashLink smooth to="/#about-us" className="nav-link">About Us</HashLink>
        </li>
          <li className="nav-item">
          <Link className="nav-link " to="/contactus"> Contact Us</Link>
        </li>

          <li className="nav-item">
          <HashLink smooth to="/#blog" className="nav-link">Blog</HashLink>
        </li>
          <li className="nav-item">
          <Link className="nav-link " to="/cardproduct">Card </Link>
        </li>
        

          <li className="nav-item">
          <Link className="nav-link " to="profile">Profile </Link>
        </li>

    
      </ul>
<div className="d-flex align-items-center gap-3">
          <Link className="nav-link" to="/login">Login</Link>
          <Link className="nav-link" to="/register">Register</Link>


</div>
      



  <div className="ms-3 gap-2 d-flex align-items-center">
      <Link to="/cardproduct"> <i class="fa-solid fa-cart-shopping"></i></Link>
 
    <i class='bx bx-heart  '></i>

  </div>
  
    </div>
  </div>

</nav>
        </>
    )
}