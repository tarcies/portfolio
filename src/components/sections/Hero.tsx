import styles from "./Hero.module.css";
import { Gap } from "../ui";
import { Link } from "react-router";

export function Hero() {
  return (
    <>
      <Gap height="5dvh"></Gap>
      <div className={styles.circle}>
        <Link to="/about">About Me</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/testimonials">Testimonials</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <Gap height="5dvh"></Gap>
    </>
  );
}
