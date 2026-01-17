"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { Users, FileText, TrendingUp, Handshake, Globe, Shield } from "lucide-react";
import styles from "./Services.module.css";

const services = [
  {
    title: "Recruitment",
    desc: "Find the top 1% talent with our AI-driven sourcing and screening process.",
    icon: Users,
    color: "#4f46e5"
  },
  {
    title: "Payroll Management",
    desc: "Automated simplified payroll processing compliant with local tax laws.",
    icon: FileText,
    color: "#ec4899"
  },
  {
    title: "Performance",
    desc: "Data-driven performance reviews and goal tracking systems.",
    icon: TrendingUp,
    color: "#10b981"
  },
  {
    title: "Consulting",
    desc: "Strategic HR planning to align workforce with business goals.",
    icon: Handshake,
    color: "#f59e0b"
  },
  {
    title: "Global Hiring",
    desc: "Hire effortlessly across borders with our EOR services.",
    icon: Globe,
    color: "#3b82f6"
  },
  {
    title: "Compliance",
    desc: "Stay protected with automatic updates on labor laws and regulations.",
    icon: Shield,
    color: "#ef4444"
  }
];

export default function Services() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  return (
    <section id="services" className={`section ${styles.services}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <h2 className={styles.sectionTitle}>Our Premium Services</h2>
          <p className={styles.sectionSubtitle}>Tailored solutions to elevate your human resources strategy.</p>
        </motion.div>

        <motion.div className={styles.carouselContainer} ref={carouselRef}>
          <motion.div 
            className={styles.carouselInner}
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            whileTap={{ cursor: "grabbing" }}
          >
            {services.map((service, index) => (
              <motion.div key={index} className={styles.card}>
                <div className={styles.iconWrapper} style={{ backgroundColor: `${service.color}15`, color: service.color }}>
                  <service.icon size={32} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className={styles.cardDecor} style={{ backgroundColor: service.color }}></div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
