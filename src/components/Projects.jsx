import { motion } from "framer-motion";
import "../styles/Projects.css";

function Projects() {

  const projects = [
    {
      title: "SwiftPay UX Redesign",
      description:
        "A UX redesign focused on improving usability through UX audits, wireframes, and interactive prototypes.",
      tags: ["UX Audit", "Wireframes", "Prototyping"]
    },

    {
      title: "QA Portfolio",
      description:
        "A software quality assurance portfolio containing test plans, bug reports, and detailed test documentation.",
      tags: ["Manual Testing", "Test Cases", "Bug Reports"]
    },

    {
      title: "Sales Dashboard",
      description:
        "An Excel dashboard transforming raw sales data into interactive reports and business insights.",
      tags: ["Excel", "KPIs", "Data Visualization"]
    },

    {
      title: "LabLink",
      description:
        "A healthcare platform concept improving communication between laboratories and healthcare providers.",
      tags: ["Healthcare", "UX Design", "Product Concept"]
    }
  ];

  return (
    <section className="projects" id="projects">

      <div className="container">

        <div className="section-title">

          <h2>Featured Projects</h2>

          <p>
            Selected projects demonstrating design,
            software quality assurance, and data analysis.
          </p>

        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <motion.div
              className="project-card card"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tags">

                {project.tags.map((tag, i) => (

                  <span key={i}>
                    {tag}
                  </span>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );

}

export default Projects;