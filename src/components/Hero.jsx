import { motion } from "framer-motion";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="image-wrapper">
            <img
              src="/profile.jpg"
              alt="Sunday Ekuvero"
            />
          </div>
        </motion.div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="hero-tag">
            Digital Professional
          </span>

          <h1>
            Designing Better Digital Experiences
            <span>{" "}With Quality & Data-Driven Insights</span>
          </h1>

          <p>
            I am Sunday Ekuvero, a multidisciplinary digital professional
            specializing in UI/UX Design, Software Quality Assurance,
            Data Analysis, and Website Development.
          </p>

          <div className="hero-buttons">

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="btn btn-primary"
            >
              View Projects
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="/Sunday_Ekuvero_CV.pdf"
              download
              className="btn btn-outline"
            >
              Download CV
            </motion.a>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;