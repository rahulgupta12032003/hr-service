import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      <Hero />
      <Services />
      <Testimonials />
      
      <section id="contact" className={`section ${styles.contact}`}>
        <div className={`container ${styles.contactContainer}`}>
          <h2 className={styles.contactTitle}>Ready to Transform Your HR?</h2>
          <p className={styles.contactText}>Get in touch with us today for a free consultation and discover how we can help your business grow.</p>
          
          <form className={styles.form}>
            <input type="text" placeholder="Full Name" className={styles.input} required />
            <input type="email" placeholder="Work Email" className={styles.input} required />
            <textarea placeholder="How can we help?" className={styles.textarea} required></textarea>
            <button type="submit" className={styles.submitBtn}>Send Message</button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
