"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.container}`}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Transform Your <span className={styles.highlight}>Workforce</span> Potential
          </motion.h1>
          <motion.p 
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Streamline your HR operations with world-class recruitment, payroll, and benefits management solutions tailored for modern businesses.
          </motion.p>
          <motion.div 
            className={styles.actions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link href="#contact" className={styles.primaryBtn}>
              Get Started <ArrowRight size={18} />
            </Link>
            <Link href="#services" className={styles.secondaryBtn}>
              Explore Services
            </Link>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {/* Abstract geometric animation or illustration */}
          <div className={styles.blob}></div>
          <div className={styles.card1}>
            <div className={styles.cardHeader}>
              <div className={styles.avatar}></div>
              <div className={styles.lines}>
                <div className={styles.line}></div>
                <div className={styles.lineSh}></div>
              </div>
            </div>
            <div className={styles.stat}>+120% Productivity</div>
          </div>
          <div className={styles.card2}>
             <span>New Hire Onboarded</span>
             <div className={styles.check}>✓</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
