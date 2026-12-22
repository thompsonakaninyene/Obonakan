
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Code2,
  GraduationCap,
} from "lucide-react";
import "./Experience.css";
import Headers from "../Header/HeadLine";

function Experience() {
  const experiences = [
    {
      role: "Frontend Web Development Trainee",
      organization: "Netisens ICT Hub",
      location: "Uyo, Akwa Ibom State, Nigeria",
      period: "SIWES / Industrial Training",
      type: "Industrial Training",
      description:
        "Participated in practical web development training, building knowledge of modern frontend technologies and developing responsive web applications.",
      responsibilities: [
        "Developed web pages using HTML, CSS, and JavaScript.",
        "Practised building responsive user interfaces.",
        "Worked with React to develop component-based applications.",
        "Used Git and GitHub during development practice.",
        "Applied problem-solving skills to practical programming tasks.",
      ],
    },
    {
      role: "Personal Projects & Technical Development",
      organization: "Independent Learning",
      location: "Nigeria",
      period: "Ongoing",
      type: "Personal Development",
      description:
        "Continuously improving my technical abilities through independent learning, academic projects, and practical software development.",
      responsibilities: [
        "Building React applications and interactive websites.",
        "Practising JavaScript and API integration.",
        "Developing student-focused digital solutions.",
        "Exploring the relationship between telecommunications and software.",
      ],
    },
  ];

  return (
    <div className="experience-section">
        <Headers />
      <section  id="experience">
        
      <div className="container">
        <div className="experience-heading">
          <span className="experience-subtitle">
            MY PROFESSIONAL JOURNEY
          </span>
          <h2>Experience <span>& Training</span></h2>
          <p>
            My practical learning experiences and continuous journey
            towards becoming a skilled technology professional.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-card" key={index}>
              <div className="experience-card-top">
                <div className="experience-icon">
                  {index === 0 ? (
                    <BriefcaseBusiness size={25} />
                  ) : (
                    <Code2 size={25} />
                  )}
                </div>

                <span className="experience-type">
                  {experience.type}
                </span>
              </div>

              <div className="experience-content">
                <h3>{experience.role}</h3>
                <h4>{experience.organization}</h4>

                <div className="experience-meta">
                  <span>
                    <CalendarDays size={15} />
                    {experience.period}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {experience.location}
                  </span>
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <h5>
                  <GraduationCap size={17} />
                  Key Activities
                </h5>

                <ul className="response">
                  {experience.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}

export default Experience;
