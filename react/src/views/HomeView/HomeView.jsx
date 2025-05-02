import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import styles from "./HomeView.module.css";
import Slider from "../../components/HomeSlides/Slider";
import logo from '../../assets/images/Logo.png';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebook, faTwitter } from '@fortawesome/free-brands-svg-icons';

export default function HomeView() {
  const user = useContext(UserContext);

  return (
    <div className={styles.homeContainer}>
      <div className={styles.logoContainer}>
        <img src={logo} alt="The Saucy Slice Logo" className={styles.logo} />
      </div>
      <h1 className="homeTitle">The Saucy Slice</h1>
      <header className={styles.header}>
        You've Never Had Sauce Like This!
      </header>
      <main className={styles.mainContent}>
        <section className={styles.section}>
        </section>

        <br />
        <p className={styles.homeSlogan}>Get Sauced!</p>
        <Slider />
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerNav}>
          <Link to="/menu" className={styles.footerLink}>Menu</Link>
          <Link to="/contact" className={styles.footerLink}>Contact Us</Link>
          <Link to="/login" className={styles.footerLink}>Employee Login</Link>
        </div>
        <div className={styles.socialLinks}>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faInstagram} className={styles.socialIcon} />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faFacebook} className={styles.socialIcon} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faTwitter} className={styles.socialIcon} />
          </a>
        </div>
        <p>&copy;2025 The Saucy Slice. All Rights Reserved </p>
      </footer>
    </div>
  );
}
