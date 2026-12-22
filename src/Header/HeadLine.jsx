import Buttons from "../Button/Button";
import "./HeadLine.css";
import logos from "../assets/Logo.png"

export default function Headers() {
  return (
    <div className="head-pages">
      <span className="logo-seen">
        <img src={logos} />
      </span>
      <Buttons />
    </div>
  );
}