import { Link } from "react-router-dom";
import "./Button.css"

export default function Buttons() {
  return (
    <div className="button-section">
      <Link to="/"><button> Home </button>
      </Link>
      <Link to="/about">
      <button>AboutMe</button>
      </Link>
      <Link to="/education">
      <button>Education</button>
      </Link>
      <Link to="/skills">
      <button>Skills</button>
      </Link>
      <Link to="/projects">
      <button>Projects</button>
      </Link>
      <Link to="/experience">
      <button>Experience</button>
      </Link>
      <Link to="/contact">
      <button>Contact</button>
      </Link>
    </div>
  );
}