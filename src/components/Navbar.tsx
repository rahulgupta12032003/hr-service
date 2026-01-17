"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Briefcase } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import styles from "./Navbar.module.css";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <Briefcase className={styles.logoIcon} />
          <span>HR Pro</span>
        </Link>
        
        <div className={styles.desktopMenu}>
          <Link href="#services" className={styles.navLink}>Services</Link>
          <Link href="#about" className={styles.navLink}>About</Link>
          <Link href="#testimonials" className={styles.navLink}>Testimonials</Link>
          <Link href="#contact" className={styles.navLink}>Contact</Link>
          <ThemeToggle />
          <Link href="#contact" className={styles.ctaButton}>Get Started</Link>
        </div>

        <div className={styles.mobileControls}>
          <ThemeToggle />
          <button 
            className={styles.menuButton} 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Link href="#services" onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="#about" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="#testimonials" onClick={() => setIsOpen(false)}>Testimonials</Link>
            <Link href="#contact" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link href="#contact" className={styles.mobileCta} onClick={() => setIsOpen(false)}>Get Started</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
