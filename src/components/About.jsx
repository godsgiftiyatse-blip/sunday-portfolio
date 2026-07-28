import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="container">

        <div className="section-title">

          <h2>
            About Me
          </h2>

          <p>
            A digital professional combining design, quality assurance,
            and data analysis to create better digital solutions.
          </p>

        </div>


        <div className="about-grid">


          <div className="about-card card">

            <p>
              I am Sunday Ekuvero, a multidisciplinary digital professional
              with training in UI/UX Design (CcHub Africa), Software Quality
              Assurance (3MTT NextGen), and Data Analysis.
            </p>


            <p>
              I specialize in designing intuitive user experiences, performing
              structured software testing, and transforming business data into
              meaningful insights.
            </p>


            <p>
              With an academic background in Microbiology and practical
              experience in operations, administration, and ICT support,
              I bring analytical thinking, attention to detail, and a
              quality-first mindset to every project.
            </p>


            <p>
              I am open to freelance, remote, and contract opportunities where
              I can help businesses improve products, maintain software quality,
              and make better decisions through data.
            </p>

          </div>


          <div className="about-highlight card">

            <h3>
              My Approach
            </h3>

            <ul>

              <li>
                User-centered design thinking
              </li>

              <li>
                Quality-focused software testing
              </li>

              <li>
                Data-driven problem solving
              </li>

              <li>
                Continuous learning and improvement
              </li>

            </ul>

          </div>


        </div>


      </div>

    </section>
  );
}

export default About;