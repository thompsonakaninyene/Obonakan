
import Headers from "../Header/HeadLine";
import "./Hero.css";
import pics from "../assets/pics.png";
import { useState, useEffect } from "react";
import Loading from "../Loading/Loading";
import { Link } from "react-router-dom";
import DownloadCV from "../components/DownloadCV";
import DownloadDocuments from "../components/DownloadDocuments";

import {
  // Github,
  // Mail,
  
  FaceExpressionless,
} from "lucide-react";

export default function Hero() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="main">
      <Headers />

      <section className="hero-section" id="home">
        <div className="hero-container">

          {/* LEFT CONTENT */}
          <div className="hero-content">

            <div className="hero-status">
              <span className="status-dot"></span>
              Welcome to my digital space
            </div>

            <p className="hero-greeting">
              Hello, I'm
            </p>

            <h1>
              Akaninyene
              <span> Thompson</span>
            </h1>

            <h2 className="tele-student">
              Telecommunications Engineering Student
              <span> & Frontend Developer</span>
            </h2>

            <p className="hero-description">
              I am passionate about technology, engineering, and building
              meaningful digital experiences. I create responsive and
              user-friendly web applications while exploring the intersection
              of telecommunications and software development.
            </p>

            {/* LOCATION */}
            <div className="hero-location">
              Ika L.G.A, Akwa Ibom, Nigeria
            </div>

            {/* ACTION BUTTONS */}
            <div className="hero-buttons">

              <Link
                to="/projects"
                className="hero-btn primary-btn"
              >
                Explore My Work
              </Link>

              <DownloadCV />
              <DownloadDocuments />

            </div>

            {/* SOCIAL LINKS */}
            <div className="hero-socials">

              <span>Connect with me:</span>

              <button
                type="button"
                onClick={() =>
                  window.open("https://github.com/", "_blank")
                }
                aria-label="GitHub"
              >
                {/* <Github size={20} /> */}
              </button>

              <button
                type="button"
                onClick={() =>
                  window.location.href =
                    "mailto:akaninyenethompson1@gmail.com"
                }
                aria-label="Email"
              >
                {/* <Mail size={20} /> */}
              </button>

              <button
                type="button"
                onClick={() =>
                  window.open("https://facebook.com/", "_blank")
                }
                aria-label="Facebook"
              >
                <FaceExpressionless size={20} />
              </button>

            </div>

            {/* EMAIL ADDRESSES */}
            <div className="hero-email">
              <span>akaninyenethompson1@gmail.com</span>
              <span>akanthompson4u@gmail.com</span>
            </div>

          </div>

          {/* RIGHT CONTENT - PROFILE */}
          <div className="hero-image-wrapper">

            <div className="hero-image-bg"></div>

            <div className="hero-image">
              <img
                src={pics}
                alt="Akaninyene Thompson - Obongakan Tech"
              />
            </div>

            {/* FLOATING TECH CARD */}
            <div className="floating-tech-card">

              <div>
                <strong>Obongakan Tech</strong>
                <small>Building with technology</small>
              </div>

            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
