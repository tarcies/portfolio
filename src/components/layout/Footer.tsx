import { Gap } from "../ui";
import styles from "./Footer.module.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export function Footer() {
  return (
    <>
      <Gap height="2dvh"></Gap>
      <footer>
        <div className={styles.footer}>
          <div className={styles["footer-logo"]}>
            <p className="display">
              tarcies<span>.</span>
            </p>
            <span className="label">full-stack web developer</span>
          </div>
          <div className={styles["footer-copyright"]}>
            <p>© 2026 tarcies. All rights reserved.</p>
          </div>
          <div className={styles["footer-links"]}>
            <a href="https://github.com/tarcies">
              <FaGithub></FaGithub>
            </a>
            <a href="https://linkedin.com/in/tarcies/">
              <FaLinkedin></FaLinkedin>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
