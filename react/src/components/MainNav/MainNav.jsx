import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import styles from "./MainNav.module.css";
import logo from "../../assets/images/Logo.jpg";

export default function MainNav() {
  const user = useContext(UserContext);

  return (
    <nav id="main-nav" className={styles.navbar}>
      <div className={styles.leftSection}>
        <img src={logo} alt="The Sauciest Pizza Logo" className={styles.logo} />
        <NavLink to="/" className={styles.navButton}>
          Home
        </NavLink>
      </div>
      <div className={styles.middleSection}>
        <NavLink to="/Menu" className={styles.navButton}>
          Menu
        </NavLink>
      </div>
      <div className={styles.rightSection}>
        <NavLink to="/contact" className={styles.navButton}>
          Contact Us
        </NavLink>

        {user ? (
          <>
            <NavLink to="/employeeProfile" className={styles.navButton}>
              Profile
            </NavLink>

            <Link to="/logout" className={styles.navButton}>
              Logout
            </Link>

            <NavLink to="/OrderStatus" className={styles.navButton}>
              Order Status
            </NavLink>

            <NavLink to="/Menu" className={styles.navButton}>
              Menu
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login" className={styles.navButton}>
              Login
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
