import Link from "next/link";
import { Briefcase, Twitter, Linkedin, Facebook } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.col}>
          <div className={styles.logo}>
            <Briefcase className={styles.icon} />
            <span>HR Pro</span>
          </div>
          <p>Empowering potential, one hire at a time.</p>
        </div>
        
        <div className={styles.col}>
          <h4>Company</h4>
          <Link href="#">About Us</Link>
          <Link href="#">Careers</Link>
          <Link href="#">Blog</Link>
        </div>
        
        <div className={styles.col}>
          <h4>Services</h4>
          <Link href="#">Recruitment</Link>
          <Link href="#">Payroll</Link>
          <Link href="#">Consulting</Link>
        </div>
        
        <div className={styles.col}>
          <h4>Connect</h4>
          <div className={styles.socials}>
            <Link href="#" aria-label="Twitter"><Twitter size={20}/></Link>
            <Link href="#" aria-label="LinkedIn"><Linkedin size={20}/></Link>
            <Link href="#" aria-label="Facebook"><Facebook size={20}/></Link>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        © {new Date().getFullYear()} HR Pro Services. All rights reserved.
      </div>
    </footer>
  );
}
