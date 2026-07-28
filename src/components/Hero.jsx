import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="container hero-container">

        <div className="hero-image">

          <div className="image-wrapper">
            <img
              src="/profile.jpg"
              alt="Sunday Ekuvero"
            />
          </div>

        </div>


        <div className="hero-content">

          <span className="hero-tag">
            Digital Professional
          </span>


          <h1>
            Designing Better Digital Experiences
            <span>
              {" "}With Quality & Data-Driven Insights
            </span>
          </h1>


          <p>
            I am Sunday Ekuvero, a multidisciplinary digital professional
            specializing in UI/UX Design, Software Quality Assurance,
            Data Analysis, and Website Development.
          </p>


          <div className="hero-buttons">

            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>


            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;