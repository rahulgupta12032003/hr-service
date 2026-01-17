"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "HR Director, TechFlow",
    text: "HR Pro revolutionized our recruitment process. We reduced our hiring time by 40% and improved candidate quality significantly.",
    image: "/avatars/1.png" // Placeholder logic
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CEO, StartUp Inc",
    text: "The payroll management system is flawless. It handled our global team's payments without a single hitch. Highly recommended!",
    image: "/avatars/2.png"
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Operations Manager, GlobalCorp",
    text: "Employee benefits used to be a headache. Now, it's a competitive advantage for us thanks to HR Pro's comprehensive solutions.",
    image: "/avatars/3.png"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextStep = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevStep = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextStep();
    }, 5000);
    return () => clearInterval(timer);
  }, [index]); // Restart timer on index change

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <section id="testimonials" className={`section ${styles.testimonials}`}>
      <div className={`container ${styles.container}`}>
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className={styles.titleWrapper}
        >
          <Quote size={48} className={styles.quoteIcon} />
          <h2 className={styles.title}>What Our Clients Say</h2>
        </motion.div>

        <div className={styles.carousel}>
          <AnimatePresence initial={false} custom={direction} mode='wait'>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className={styles.card}
            >
              <p className={styles.text}>"{testimonials[index].text}"</p>
              <div className={styles.author}>
                <div className={styles.avatarPlaceholder}>{testimonials[index].name.charAt(0)}</div>
                <div className={styles.info}>
                  <div className={styles.name}>{testimonials[index].name}</div>
                  <div className={styles.role}>{testimonials[index].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <button className={`${styles.navBtn} ${styles.prev}`} onClick={prevStep} aria-label="Previous Testimonial">
            <ChevronLeft />
          </button>
          <button className={`${styles.navBtn} ${styles.next}`} onClick={nextStep} aria-label="Next Testimonial">
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
