import { Gap } from "../ui";
import styles from "./Footer.module.css";
import { SocialIcon } from "../ui";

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
            <SocialIcon url="https://github.com/tarcies" />
            <SocialIcon url="https://linkedin.com/in/tarcies/" />
          </div>
        </div>
      </footer>
    </>
  );
}
