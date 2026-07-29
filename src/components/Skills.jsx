import { motion } from "framer-motion";
import "../styles/Skills.css";

function Skills() {

  const skillGroups = [
    {
      title: "UI/UX Design",
      skills: [
        { name: "Wireframing", level: 95 },
        { name: "Prototyping", level: 90 },
        { name: "User Research", level: 88 },
        { name: "UX Audits", level: 92 }
      ]
    },

    {
      title: "Software Quality Assurance",
      skills: [
        { name: "Manual Testing", level: 92 },
        { name: "Test Cases", level: 90 },
        { name: "Bug Reporting", level: 95 },
        { name: "Regression Testing", level: 88 }
      ]
    },

    {
      title: "Data Analysis",
      skills: [
        { name: "Excel Dashboards", level: 88 },
        { name: "Data Visualization", level: 85 },
        { name: "KPI Reporting", level: 82 },
        { name: "Business Insights", level: 84 }
      ]
    },

    {
      title: "Technology & Operations",
      skills: [
        { name: "Website Development", level: 85 },
        { name: "IT Support", level: 88 },
        { name: "Project Management", level: 80 },
        { name: "Operations & Administration", level: 86 }
      ]
    }
  ];

  return (
    <section className="skills" id="skills">

      <div className="container">

        <div className="section-title">
          <h2>Skills</h2>

          <p>
            A combination of creative, technical, and analytical
            skills to solve digital problems.
          </p>
        </div>

        <div className="skills-grid">

          {skillGroups.map((group, index) => (

            <motion.div
              className="skill-card card"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >

              <h3>{group.title}</h3>

              {group.skills.map((skill, i) => (

                <div className="skill-item" key={i}>

                  <div className="skill-header">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>

                  <div className="skill-bar">

                    <motion.div
                      className="skill-progress"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1 }}
                      viewport={{ once: true }}
                    />

                  </div>

                </div>

              ))}

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;