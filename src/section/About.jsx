
import {
  GraduationCap,
  Code2,
  RadioTower,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

import "./About.css";
import image from "../assets/my pics.jpg";
import Headers from "../Header/HeadLine";

function About() {
  const highlights = [
    {
      icon: <GraduationCap size={24} />,
      title: "Education",
      description: "Telecommunications Engineering student at FUTO.",
    },
    {
      icon: <Code2 size={24} />,
      title: "Web Development",
      description: "Building responsive and user-friendly web applications.",
    },
    {
      icon: <RadioTower size={24} />,
      title: "Engineering",
      description: "Interested in communication systems and emerging technologies.",
    },
    {
      icon: <Lightbulb size={24} />,
      title: "Innovation",
      description: "Exploring technology to solve practical problems.",
    },
  ];

  return (
    <div className="main-div">
      <Headers />

      <section className="about-section" id="about">
        <div className="container">

          <div className="about-heading">
            <span className="about-subtitle">GET TO KNOW ME</span>

            <h2>
              About <span>Me</span>
            </h2>

            <p>
              A little introduction to my background, interests, and
              passion for technology.
            </p>
          </div>

          <div className="about-content">

            {/* IMAGE */}
            <div className="about-image-wrapper">
              <div className="about-image-border">
                <img
                  src={image}
                  alt="Akaninyene Thompson"
                  className="about-image"
                />
              </div>

              <div className="about-image-caption">
                <Code2 size={22} />

                <div className="akan-tech">
                  <strong>Obongakan Tech</strong>
                  <span>Technology • Creativity • Innovation</span>
                </div>
              </div>
            </div>

            {/* ABOUT TEXT */}
            <div className="about-text">

              <h3>
                Engineering Ideas into
                <span> Digital Experiences</span>
              </h3>

              <p>
                My name is Thompson, Akaninyene Monday, a Telecommunications
                Engineering student, School of Electrical System Engineering and Technology(SESET) at the Federal University of
                Technology, Owerri (FUTO), with a growing passion for
                frontend development and modern technology.
              </p>

              <p>
                My interests span telecommunications, web technologies,
                software development, and digital innovation. I enjoy
                learning how technology works and applying that knowledge
                to build useful, accessible, and responsive digital
                solutions.
              </p>

              <p>
                Through academic learning, personal projects, and
                practical experience, I continue to develop my technical
                skills while exploring the connection between engineering
                and software development.
              </p>

              {/* HIGHLIGHTS */}
              <div className="about-highlights">
                {highlights.map((item, index) => (
                  <div className="about-highlight" key={index}>
                    <div className="highlight-icon">
                      {item.icon}
                    </div>

                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a href="/contact" className="about-contact-btn">
                Let's Connect
                <ArrowUpRight size={18} />
              </a>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
