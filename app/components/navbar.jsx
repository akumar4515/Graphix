import Link from "next/link";
import styles from "./navbar.module.css";

const Navbar = () => {
  return (
    <nav className={styles.main}>
      <div className={styles.imgCont}>
        <img src="/logo-white.png" alt="Logo" className={styles.image} />
      </div>

      <div className={styles.navLinks}>
        <Link href="/" className={styles.link}>Home</Link>
        <Link href="/about" className={styles.link}>About</Link>
        <Link href="/services" className={styles.link}>Services</Link>
        <Link href="/projects" className={styles.link}>Projects</Link>
        <Link href="/contact" className={styles.link}>Contact</Link>
      </div>

      <div className={styles.auth}>
        <div className={styles.login}>Login</div>
        <div className={styles.getStart}>Get Started Free</div>
      </div>
    </nav>
  );
};

export default Navbar;