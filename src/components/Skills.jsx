import "../styles/Skills.css";

function Skills() {

  const skillGroups = [
    {
      title: "UI/UX Design",
      skills: [
        "Wireframing",
        "Prototyping",
        "User Research",
        "UX Audits"
      ]
    },

    {
      title: "Software Quality Assurance",
      skills: [
        "Manual Testing",
        "Test Cases",
        "Bug Reporting",
        "Regression Testing"
      ]
    },

    {
      title: "Data Analysis",
      skills: [
        "Excel Dashboards",
        "Data Visualization",
        "KPI Reporting",
        "Business Insights"
      ]
    },

    {
      title: "Technology & Operations",
      skills: [
        "Website Development",
        "IT Support",
        "Project Management",
        "Operations & Administration"
      ]
    }
  ];


  return (

    <section className="skills" id="skills">

      <div className="container">

        <div className="section-title">

          <h2>
            Skills
          </h2>

          <p>
            A combination of creative, technical, and analytical
            skills to solve digital problems.
          </p>

        </div>


        <div className="skills-grid">

          {skillGroups.map((group, index) => (

            <div className="skill-card card" key={index}>

              <h3>
                {group.title}
              </h3>


              <div className="skill-list">

                {group.skills.map((skill, i) => (

                  <span key={i}>
                    {skill}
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

export default Skills;