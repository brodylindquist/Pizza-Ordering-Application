import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import styles from "./HomeView.module.css";
import Slider from "../../components/HomeSlides/Slider";
import logo from '../../assets/images/Logo.jpg';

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
          <Link to="/menu" className={styles.orderLink}>
          <h2>Order Online</h2>
          </Link>
          <p>Get Your Saucey Slice Delivered</p>
        </section>

        <br />
        <p className={styles.homeSlogan}>Get Sauced!</p>
        <p className={styles.homeJoke}>No Pinapple on Pizza Allowed Here!</p>
        <Slider />
      </main>
      <footer className={styles.footer}>
        <p>&copy;2025 The Saucy Slice. All Rights Reserved </p>
      </footer>
    </div>
  );
}
