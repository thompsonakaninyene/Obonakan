
import fan from "../assets/fan.png";
import coil from "../assets/coil-winding.jpg";
import circuit from "../assets/electronic-circuit.jpg";
import coils from "../assets/coils.jpg"
import {
  GraduationCap,
  ChefHat,
  FolderCode,
  ArrowUpRight,
  Cpu,
  Zap,
  Wrench,
  Code2,
  CircuitBoard,
} from "lucide-react";

import "./Projects.css";
import Headers from "../Header/HeadLine";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Machine Winding System",
      category: "Electrical Engineering",
      description:
        "Practical electrical engineering experience involving electric machine winding principles, coil arrangement, copper wire selection, insulation, and understanding the operation of electrical machines.",
      image: fan,
      icon: Zap,
      technologies: [
        "Motor Winding",
        "Copper Wire",
        "Electrical Machines",
        "Coil Arrangement",
        "Testing",
      ],
      status: "Practical Work",
      type: "engineering",
    },

    {
      id: 2,
      title: "Electric Fan Coil Winding",
      category: "Electrical & Electronics",
      description:
        "Hands-on practical work involving electric fan coil winding, identification of winding terminals, insulation, coil arrangement, and understanding the operating principles of electric fan motors.",
      image: coils,
      icon: Wrench,
      technologies: [
        "Coil Winding",
        "Copper Wire",
        "Insulation",
        "Motor Components",
        "Continuity Testing",
      ],
      status: "Practical Work",
      type: "engineering",
    },

    {
      id: 3,
      title: "Electric Fan Coil Winding",
      category: "Electrical & Electronics",
      description:
        "Hands-on practical work involving electric fan coil winding, identification of winding terminals, insulation, coil arrangement, and understanding the operating principles of electric fan motors.",
      image: coil,
      icon: Wrench,
      technologies: [
        "Coil Winding",
        "Copper Wire",
        "Insulation",
        "Motor Components",
        "Continuity Testing",
      ],
      status: "Practical Work",
      type: "engineering",
    },

    {
      id: 4,
      title: "Electronic Circuit Construction",
      category: "Electronics",
      description:
        "Practical exploration of electronic components and circuit construction, including component identification, soldering, circuit connections, and basic electronic testing.",
      image: circuit,
      icon: Cpu,
      technologies: [
        "Resistors",
        "Capacitors",
        "Diodes",
        "Transistors",
        "Soldering",
        "Circuit Testing",
      ],
      status: "Practical Work",
      type: "engineering",
    },

    {
      id: 5,
      title: "LearnSphere LMS",
      category: "React Development",
      description:
        "A student learning management system designed to support student registration, authentication, course access, quizzes, progress tracking, and academic dashboards.",
      image: null,
      icon: GraduationCap,
      technologies: [
        "React",
        "JavaScript",
        "React Router",
        "Context API",
        "CSS3",
        "LocalStorage",
      ],
      status: "Frontend Project",
      type: "software",
    },

    {
      id: 6,
      title: "Recipe Finder",
      category: "JavaScript Development",
      description:
        "A responsive recipe discovery application that allows users to search recipes, explore categories, filter results, view recipe details, and save their favourite recipes.",
      image: null,
      icon: ChefHat,
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "DummyJSON API",
        "LocalStorage",
      ],
      status: "Frontend Project",
      type: "software",
    },
  ];

  return (
    <div className="projects-section">
      <Headers />

      <section className="projects-main" id="projects">
        <div className="container">

          {/* PROJECTS INTRODUCTION */}
          <div className="projects-heading">
            <span className="projects-subtitle">
              <Code2 size={16} />
              MY WORK & PRACTICAL EXPERIENCE
            </span>

            <h2>
              Featured <span>Projects</span>
            </h2>

            <p>
              Exploring the intersection of engineering and
              technology through practical electrical and
              electronic projects, alongside creative software
              development solutions.
            </p>
          </div>

          {/* PROJECT CATEGORY INFORMATION */}
          <div className="projects-overview">

            <div className="overview-item">
              <Zap size={23} />
              <div>
                <h4>Electrical Works</h4>
                <span>Machines & Coil Winding</span>
              </div>
            </div>

            <div className="overview-item">
              <CircuitBoard size={23} />
              <div>
                <h4>Electronics</h4>
                <span>Circuits & Components</span>
              </div>
            </div>

            <div className="overview-item">
              <Code2 size={23} />
              <div>
                <h4>Software</h4>
                <span>Frontend Development</span>
              </div>
            </div>

          </div>

          {/* PROJECT CARDS */}
          <div className="projects-grid">

            {projects.map((project) => {
              const ProjectIcon = project.icon;

              return (
                <article
                  className="project-card"
                  key={project.id}
                >

                  {/* PROJECT IMAGE */}
                  <div className="project-image">

                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                      />
                    ) : (
                      <div className="project-placeholder">
                        <ProjectIcon size={65} strokeWidth={1.3} />
                        <span>{project.title}</span>
                      </div>
                    )}

                    <span className="project-status">
                      {project.status}
                    </span>

                    <span className="project-number">
                      0{project.id}
                    </span>

                  </div>

                  {/* PROJECT DETAILS */}
                  <div className="project-content">

                    <div className="project-category">
                      <ProjectIcon size={19} />
                      <span>{project.category}</span>
                    </div>

                    <h3>{project.title}</h3>

                    <p className="project-description">
                      {project.description}
                    </p>

                    {/* TECHNOLOGIES */}
                    <div className="project-technologies">

                      {project.technologies.map(
                        (technology) => (
                          <span key={technology}>
                            {technology}
                          </span>
                        )
                      )}

                    </div>

                    {/* PROJECT ACTION */}
                    <div className="project-actions">

                      <a
                        href="#contact"
                        className="project-link"
                      >
                        Discuss Project
                        <ArrowUpRight size={18} />
                      </a>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

          {/* PROJECT FOOTER */}
          <div className="projects-footer">

            <div className="footer-icon">
              <FolderCode size={25} />
            </div>

            <div className="footer-text">
              <h3>Always Learning, Always Building.</h3>

              <p>
                More electrical, electronic, telecommunications,
                and software development projects will be added
                as I continue learning, experimenting, and
                developing innovative solutions.
              </p>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}

export default Projects;
