import { FaPeopleGroup } from "react-icons/fa6";
import styles from "./about.module.css";
import { IoArrowForwardOutline, IoTrendingUp } from "react-icons/io5";
const About = () => {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <div className={styles.heroSec1}>
          <h4 className={styles.sec1Catch}>
             <FaPeopleGroup className={styles.trendIcon} />
            About Graphix
           
          </h4>
          <h1 className={styles.sec1Head}>Turning Data into meaningful Insights</h1>
          <p className={styles.sec1Text}>
            Graphix is a modern data visulaization platform designed to help you explore, analyze and understand your data with ease and confidence.
          </p>
          <button className={styles.sec1GetStart}>
            Get started
            <IoArrowForwardOutline className={styles.arrowIcon} />
          </button>
        </div>
        <div className={styles.heroSec2}>
          <img
            src="/about-hero-img.svg"
            alt="hero"
            className={styles.heroImg}
          />
        </div>
      </div>
    </main>
  );
};

export default About;
