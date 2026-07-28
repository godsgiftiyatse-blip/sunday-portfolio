import "../styles/Projects.css";

function Projects() {

  const projects = [
    {
      title: "SwiftPay UX Redesign",
      description:
        "A UX redesign project focused on improving usability through UX audits, wireframes, and interactive prototypes.",
      tags: [
        "UX Audit",
        "Wireframes",
        "Prototyping"
      ]
    },

    {
      title: "QA Portfolio",
      description:
        "A software quality assurance portfolio containing test plans, test cases, bug reports, and defect documentation.",
      tags: [
        "Manual Testing",
        "Test Cases",
        "Bug Reports"
      ]
    },

    {
      title: "Sales Dashboard",
      description:
        "An Excel-based dashboard that transforms sales data into meaningful reports and business insights.",
      tags: [
        "Excel",
        "KPIs",
        "Data Visualization"
      ]
    },

    {
      title: "LabLink",
      description:
        "A healthcare platform concept designed to improve communication between laboratories and healthcare providers.",
      tags: [
        "Product Concept",
        "UX Design",
        "Healthcare"
      ]
    }
  ];


  return (

    <section className="projects" id="projects">

      <div className="container">


        <div className="section-title">

          <h2>
            Featured Projects
          </h2>

          <p>
            Selected projects demonstrating design,
            quality assurance, and data analysis skills.
          </p>

        </div>



        <div className="projects-grid">

          {projects.map((project, index) => (

            <div className="project-card card" key={index}>


              <h3>
                {project.title}
              </h3>


              <p>
                {project.description}
              </p>



              <div className="project-tags">

                {project.tags.map((tag, i) => (

                  <span key={i}>
                    {tag}
                  </span>

                ))}

              </div>


            </div>

          ))}

        </div>


      </div>

    </section>

  );

}


export default Projects;