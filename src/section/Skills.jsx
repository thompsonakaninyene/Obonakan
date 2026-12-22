import multiples from "../assets/multiple.jpg";
import makings from "../assets/making.jpg";
import markings from "../assets/mark.jpg";
import images from "../assets/images.jpg";
import bags from "../assets/Bag1.jpg";
import bag from "../assets/Bags2.jpg";
import nice from "../assets/Bags3.jpg";
import shoe from "../assets/shoes.jpg";
import sandal from "../assets/sandals.jpg"
import {
  Code2,
  Monitor,
  RadioTower,
  Network,
  Database,
  GitBranch,
  Cpu,
  Lightbulb,
  MarsStroke,
} from "lucide-react";

import "./Skills.css";
import Headers from "../Header/HeadLine";

function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      icon: <Monitor size={23} />,
      description: "Building responsive and interactive web interfaces.",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Responsive Design",
      ],
    },
    {
      title: "Programming & Tools",
      icon: <Code2 size={23} />,
      description: "Tools and technologies used in my development journey.",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "React Router",
        "Lucide React",
      ],
    },
    {
      title: "Telecommunications",
      icon: <RadioTower size={23} />,
      description:
        "Engineering concepts related to communication technology.",
      skills: [
        "Communication Systems",
        "Computer Networks",
        "Networking Fundamentals",
        "Wireless Communication",
      ],
    },
    {
      title: "Engineering & Innovation",
      icon: <Cpu size={23} />,
      description:
        "Exploring the relationship between engineering and technology.",
      skills: [
        "Electrical and Electronics Fundamentals",
        "IoT Concepts",
        "Technical Problem Solving",
        "Technology Research",
      ],
    },
       {
      title: "Entrepreneurship & Marketing",
      icon: <MarsStroke size={23} />,
      description: "Exploring digital marketing",
      skills:[
        <span>
          <img src={multiples} width={270} />,
          <p>Price: &#8358;7,500.00 each</p>
          <img src={nice} width={270} />,
          <p>Price: &#8358;7,500.00 each</p>
          
        </span>
      ]
    },
   
     {
      title: "Entrepreneurship & Marketing",
      icon: <MarsStroke size={23} />,
      description: "Exploring digital marketing",
      skills:[
        <span>
          <img src={makings } width={270} />,
        <p>Price: &#8358;7,000.00</p>
        <img src={bag} width={270} />,
        <p>Price: &#8358;7,500.00</p>
        </span>
      ]
    },

     {
      title: "Entrepreneurship & Marketing",
      icon: <MarsStroke size={23} />,
      description: "Exploring digital marketing",
      skills:[
        <span>
          <img src={images} width={270} />,
        <p>Price: &#8358;25,000.00 </p>
        <img src={shoe} width={270} />,
        <p>Price: &#8358;30,000.00 </p>
        </span>
        
      ]
    },

     {
      title: "Entrepreneurship & Marketing",
      icon: <MarsStroke size={23} />,
      description: "Exploring digital marketing",
      skills:[
        <span>
          <img src={markings} width={270} />
          <p>Price: &#8358;6,500.00</p>
          <img src={bags} width={270}  />
          <p>Price: &#8358;6,500.00</p>
          <img src={sandal} width={270}  />
          <p>Price: &#8358;20,00.00</p>
        </span>,
      
        
      ]
    }
  ];

  return (
    <div className="skills-main">
      <Headers />

      <section className="skills-section" id="skills">
        <div className="skills-container">
          <div className="skills-heading">
            <span className="skills-subtitle">
              WHAT I WORK WITH
            </span>

            <h2>
              My <span>Skills</span>
            </h2>

            <p>
              Technologies, tools, and engineering areas I am
              learning and developing through practice.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <div className="skill-card" key={index}>
                <div className="skill-card-heading">
                  <div className="skill-icon">
                    {group.icon}
                  </div>

                  <h3>{group.title}</h3>
                </div>

                <p className="skill-description">
                  {group.description}
                </p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="skills-bottom-note">
            <div className="skills-note-icon">
              <Lightbulb size={25} />
            </div>
            <div className="skills-note-content">
              <h3>Always Learning, Always Improving</h3>

              <p>
                I believe in continuous learning, practical
                experience, and applying technology to solve
                real-world problems.
              </p>
            </div>

            <div className="skills-note-decoration">
              <Network size={32} />
              <Database size={32} />
              <GitBranch size={32} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Skills;
