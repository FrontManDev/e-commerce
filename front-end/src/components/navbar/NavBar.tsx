import { useState } from "react";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import styles from './NavBar.module.css';

const NavBar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>
        <span className={styles.letter}>S</span>hope<span className={styles.letter}>C</span>lass
      </h1>

      <div className={`${styles.navactions} ${menuOpen ? styles.active : ''}`}>
        <ul className={styles.menu}>
          <li className={styles.menuItem}>Shop</li>
          <li className={styles.menuItem}>Men</li>
          <li className={styles.menuItem}>Women</li>
          <li className={styles.menuItem}>Kids</li>
        </ul>

        <div className={styles.actions}>
          <button className={styles.loginBtn}>Login</button>
          <FaShoppingCart className={styles.cartIcon} />
        </div>
      </div>

      <div className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default NavBar;