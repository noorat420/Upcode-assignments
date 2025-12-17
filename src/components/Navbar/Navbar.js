import { NavLink } from "react-router-dom";
import logoimg from "../../assets/images/logo/logo.png";
import styles from '../../styles/navbar.module.css';
import 'bootstrap-icons/font/bootstrap-icons.css';


function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
        <div className="container">
          <NavLink className="navbar-brand d-flex align-items-center" to="/">
            <img className={styles.logo} src={logoimg} alt="Logo" />
            <span className={styles.brandName}>MallMitra</span>
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
             
              <li className="nav-item">
                <NavLink to="/products" className="nav-link">
                  Products
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className="nav-link">
                  Contact Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className="nav-link">
                  About Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/login" className="nav-link">
                Login
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/cart" className="nav-link position-relative">
                  <i className="bi bi-cart3 fs-5"></i>
                </NavLink>
              </li>
               
            </ul>
            <form className="d-flex ms-lg-3 mt-2 mt-lg-0" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search products"
                aria-label="Search"
              />
              <button className="btn btn-outline-primary" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
