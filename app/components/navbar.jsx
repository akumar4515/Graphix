"use client";

import Link from "next/link";
import { useState,useEffect } from "react";
import { usePathname } from "next/navigation";
import styles from "./navbar.module.css";
import { IoMenuOutline, IoCloseOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router=useRouter();
  
  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav className={styles.main}>
        <div className={styles.imgCont}>
          <img src="/logo-white.png" alt="Logo" className={styles.image} />
        </div>

        <div className={styles.navLinks}>
          <Link
            href="/"
            className={`${styles.link} ${pathname === "/" ? styles.active : ""}`}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`${styles.link} ${pathname === "/about" ? styles.active : ""}`}
          >
            About
          </Link>

          <Link
            href="/services"
            className={`${styles.link} ${pathname === "/services" ? styles.active : ""}`}
          >
            Services
          </Link>

          <Link
            href="/projects"
            className={`${styles.link} ${pathname === "/projects" ? styles.active : ""}`}
          >
            Projects
          </Link>

          <Link
            href="/contact"
            className={`${styles.link} ${pathname === "/contact" ? styles.active : ""}`}
          >
            Contact
          </Link>
        </div>

        <div className={styles.auth}>
          <div className={styles.login} onClick={()=>router.push('/login')}>Login</div>
          <div className={styles.getStart}>Get Started Free</div>
          {isMenuOpen ? (
            <IoCloseOutline
              className={styles.menuIcon}
              onClick={() => handleMenuClick()}
            />
          ) : (
            <IoMenuOutline
              className={styles.menuIcon}
              onClick={() => handleMenuClick()}
            />
          )}
        </div>
      </nav>
      {isMenuOpen && (
        <div className={styles.mobileNav}>
          <div className={styles.sideNavLinks}>
            <Link
              href="/"
              className={`${styles.sideLink} ${pathname === "/" ? styles.active : ""}`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`${styles.sideLink} ${pathname === "/about" ? styles.active : ""}`}
            >
              About
            </Link>

            <Link
              href="/services"
              className={`${styles.sideLink} ${pathname === "/services" ? styles.active : ""}`}
            >
              Services
            </Link>

            <Link
              href="/projects"
              className={`${styles.sideLink} ${pathname === "/projects" ? styles.active : ""}`}
            >
              Projects
            </Link>

            <Link
              href="/contact"
              className={`${styles.sideLink} ${pathname === "/contact" ? styles.active : ""}`}
            >
              Contact
            </Link>
          </div>

          <div className={styles.sideAuth}>
            <div className={styles.sideLogin}>Login</div>
            <div className={styles.sideGetStart}>Get Started Free</div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
