import { useState } from "react";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import styles from './NavBar.module.css';

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>
        <span className={styles.letter}>S</span>hope
        <span className={styles.letter}>C</span>lass
      </h1>

      <div className={`${styles.navactions} ${menuOpen ? styles.active : ''}`}>
        <ul className={styles.menu}>
          <li>
            <Link to="/" className={styles.menuItem}>Shop</Link>
          </li>
          <li>
            <Link to="/men" className={styles.menuItem}>Men</Link>
          </li>
          <li>
            <Link to="/women" className={styles.menuItem}>Women</Link>
          </li>
          <li>
            <Link to="/kids" className={styles.menuItem}>Kids</Link>
          </li>
        </ul>

        <div className={styles.actions}>
          <Link to="/login">
            <button className={styles.loginBtn} >Login</button>
          </Link>

          <Link to="/cart">
            <FaShoppingCart className={styles.cartIcon} />
          </Link>
        </div>
      </div>

      <div className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default NavBar;