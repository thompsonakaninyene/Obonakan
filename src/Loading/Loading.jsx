
import { GraduationCap, BookOpen, Sparkles } from "lucide-react";
import "./Loading.css"

function Loading() {
  return (
    <div
      className="learnsphere-loading"
      role="status"
      aria-live="polite"
      aria-label="Loading LearnSphere"
    >
      <div className="loading-background">
        <span className="loading-circle circle-one"></span>
        <span className="loading-circle circle-two"></span>
        <span className="loading-circle circle-three"></span>
      </div>

      <div className="loading-content">
        <div className="loading-logo-container">
          <div className="loading-ring"></div>
          <div className="loading-ring ring-two"></div>

          <div className="loading-logo">
            <GraduationCap size={55} strokeWidth={1.8} />
          </div>
        </div>

        <div className="loading-brand">
          <h1>
            Digital space and <span>Engineering Hub</span>
          </h1>
          <p>Learn. Track. Achieve.</p>
        </div>

        <div className="loading-message">
          <Sparkles size={17} />
          <span>Exploring your Professional experience and collaboration...</span>
        </div>

        <div className="loading-progress">
          <div className="loading-progress-fill"></div>
        </div>

        <div className="loading-bottom">
          <BookOpen size={16} />
          <span>Your journey to knowledge starts here</span>
        </div>
      </div>
    </div>
  );
}

export default Loading;
