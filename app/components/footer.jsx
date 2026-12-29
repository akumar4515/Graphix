'use client';
import { IoLogoGithub,IoLogoYoutube,IoLogoTwitter,IoLogoLinkedin } from 'react-icons/io5';
import styles from './footer.module.css';
import { useRouter } from 'next/navigation';

export const Footer = () => {
    const navigate=useRouter();
    return (
        <footer className={styles.footer}>
            <main className={styles.footerMain}>
            <div className={styles.footerSec}>
                <div className={styles.footerSecHead} onClick={()=>navigate.push('/')}>
                    <img src="/logo-white.png" alt="logo" />
                </div>
                <div className={styles.footerSecSubHead}>
                    <p className={styles.footerSecSubHeadText}>Visualize</p>
                    <p className={styles.footerSecSubHeadText}>Analyze</p>
                    <p className={styles.footerSecSubHeadText}>Explore</p>
                </div>
            </div>
            <div className={styles.QuickLinks}>
                <div className={styles.linksHead}>
                    <p className={styles.linksHeadText}>Quick Links</p>
                </div>
                <div className={styles.linksSubHead}>
                    <a href='' className={styles.linksSubHeadText}>Home</a>
                    <a href='' className={styles.linksSubHeadText}>Solutions</a>
                    <a href='' className={styles.linksSubHeadText}>Pricing</a>
                    <a href='' className={styles.linksSubHeadText}>About</a>
                </div>
            </div>
            <div className={styles.resources}>
                <div className={styles.resourcesHead}>
                    <p className={styles.resourcesHeadText}>Resources</p>
                </div>
                <div className={styles.resourcesSubHead}>
                    <a href='' className={styles.resourcesSubHeadText}>Blog</a>
                    <a href='' className={styles.resourcesSubHeadText}>Documentation</a>
                    <a href='' className={styles.resourcesSubHeadText}>Help Center</a>
                    <a href='' className={styles.resourcesSubHeadText}>FAQs</a>
                </div>
            </div>
            <div className={styles.connect}>
                <div className={styles.connectHead}>
                    <p className={styles.connectHeadText}>Connect With Us</p>
                </div>
                <div className={styles.connectSubHead}>
                   <a href='#'><IoLogoGithub className={styles.icon} /></a> 
                    <a href='#'><IoLogoYoutube className={styles.icon} /></a>
                    <a href='#'><IoLogoTwitter className={styles.icon} /></a>
                    <a href='#'><IoLogoLinkedin className={styles.icon} /></a>
                </div>

            </div>
            <div className={styles.subscribe}>
                <div className={styles.subscribeHead}>
                    <p className={styles.subscribeHeadText}>Subscribe to our Newsletter</p>
                </div>
                <div className={styles.subscribeSubHead}>
                    <input type="email" placeholder="Enter your email" className={styles.subscribeInput} />
                    <button className={styles.subscribeButton}>Subscribe</button>
                </div>
            </div>
            </main>
            <hr></hr>
            <bottom className={styles.footerBottom}>
                <p className={styles.copyright}>&copy; 2026 Graphix. All rights reserved.</p>
                <div className={styles.links}>
                    <a className={styles.link} href="#">
                        Privacy Policy
                    </a>
                    <a className={styles.link} href="#">
                        Terms of Service
                    </a>
                    <a className={styles.link} href="#">
                        Contact Us
                    </a>
                </div>
            </bottom>
        </footer>
    );
};

export default Footer;