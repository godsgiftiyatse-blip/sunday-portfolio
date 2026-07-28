import "../styles/Services.css";

function Services() {

  const services = [
    {
      title: "UI/UX Design",
      description:
        "Creating intuitive interfaces, wireframes, prototypes, and user-centered digital experiences."
    },

    {
      title: "Software QA Testing",
      description:
        "Manual testing, test cases, bug reports, regression testing, and quality assurance documentation."
    },

    {
      title: "Data Analysis",
      description:
        "Transforming data into insights through Excel dashboards, reports, and KPI analysis."
    },

    {
      title: "Website Development",
      description:
        "Building responsive and modern websites focused on performance and user experience."
    },

    {
      title: "UX Audits",
      description:
        "Evaluating digital products and providing recommendations to improve usability."
    },

    {
      title: "Project Management",
      description:
        "Supporting planning, coordination, documentation, and successful project delivery."
    },

    {
      title: "IT Support",
      description:
        "Providing technical support and solutions for digital operations."
    },

    {
      title: "Executive Assistance",
      description:
        "Helping with organization, documentation, communication, and workflow management."
    }
  ];


  return (

    <section className="services" id="services">

      <div className="container">


        <div className="section-title">

          <h2>
            Services
          </h2>

          <p>
            Digital solutions that help businesses improve products,
            processes, and decision-making.
          </p>

        </div>



        <div className="services-grid">

          {services.map((service, index) => (

            <div className="service-card card" key={index}>

              <h3>
                {service.title}
              </h3>


              <p>
                {service.description}
              </p>

            </div>

          ))}

        </div>


      </div>

    </section>

  );

}


export default Services;