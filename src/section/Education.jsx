
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
} from "lucide-react";

import "./Education.css";
import Headers from "../Header/HeadLine";

function Education() {
  const education = [
    {
      level: "University Education",
      institution: "Federal University of Technology, Owerri (FUTO)",
      course: "Telecommunications Engineering",
      period: "500 Level",
      location: "Owerri, Imo State, Nigeria",
      description:
        "Developing knowledge in telecommunications systems, communication technologies, electronics, and engineering principles while exploring software and web development.",
      icon: <GraduationCap size={100} strokeWidth={1.3} />,
    },

     {
      level: "Secondary Education",
      institution: "Government Technical College, Ika",
      course: "Electrical and Electronics Engineering",
      period: "JT1 - ST3",
      location: "Ikot Uko Ika, Ika Local Government Area, Akwa Ibom State, Nigeria.",
      description: "Developing knowlege in electrical and electronics, designs, and simulations.",
      icon: <GraduationCap size={100} strokeWidth={1.3} />
    },

    {
      level: "Primary Education",
      institution: "St. Athanasius Primary School, Ikot Inyang, Ika",
      period: "Elementary 6",
      location: "Ikot Inyang, Ika, Akwa Ibom State.",
      description: "Building basic and foundamental concept",
      icon: <GraduationCap size={100} strokeWidth={1.3} />,
    },

   
  ];

  

  return (
    <div className="education-main">
      <Headers />

      <section className="education-section" id="education">
        <div className="education-container">

          {/* HEADING */}
          <div className="education-heading">
            <span className="education-subtitle">
              MY ACADEMIC JOURNEY
            </span>

            <h2>
              Education <span>& Background</span>
            </h2>

            <p>
              My academic foundation and continuous learning journey
              in technology.
            </p>
          </div>

          {/* EDUCATION TIMELINE */}
         <div className="education-generals">

           <div className="education-timeline">

            {education.map((item, index) => (
              <div className="education-card" key={index}>

                {/* ICON */}
                <div className="education-icon">
                  {item.icon}
                  <span className="education-icon-label">
                    FUTO
                  </span>
                </div>

                

                {/* DETAILS */}
                <div className="education-details">

                  <span className="education-level">
                    {item.level}
                  </span>

                  <h3>{item.institution}</h3>

                  <h4>{item.course}</h4>

                  <div className="education-meta">

                    <span>
                      <CalendarDays size={16} />
                      {item.period}
                    </span>

                    <span>
                      <MapPin size={16} />
                      {item.location}
                    </span>

                  </div>

                  <p>{item.description}</p>

                  <div className="education-focus">
                    <BookOpen size={18} />
                    <span>
                      Engineering, Technology & Innovation
                    </span>
                  </div>

                </div>
              </div>
            ))}

          </div>
         </div>

          {/* ADDITIONAL INFORMATION */}
          <div className="education-note">
            <GraduationCap size={23} />

            <p>
              Committed to continuous learning, technical growth,
              and developing innovative solutions through engineering
              and software development.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Education;
