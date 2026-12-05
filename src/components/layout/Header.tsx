import styles from "./Header.module.css";
import { Navbar } from "./Navbar";
import { ThemeToggle } from "./ThemeToggle";
import { TextBlock } from "../ui";
import { Link, useLocation } from "react-router";
import { pages } from "../../App";

export function Header() {
  const currPath = useLocation().pathname;

  return (
    <header>
      {currPath !== "/" && <Navbar activePath={currPath} />}
      <div className={styles.header}>
        <div className={styles["header-title"]}>
          <p className={styles["system-label"]}>PORTFOLIO</p>
          <Link to={"/"} className="display">
            tarcies<span>.</span>dev
          </Link>
          <p className="display"></p>
          <div className={`label ${styles["header-meta"]}`}>
            <span>B.ICT // </span>
            <span>Junior Web Dev // </span>
            <span>React.js • </span>
            <span>TypeScript • </span>
            <span>PostgreSQL</span>
          </div>
        </div>
        <div className={styles["header-theme"]}>
          <ThemeToggle />
        </div>
      </div>
      {currPath !== "/" && (
        <TextBlock title={pages[currPath] || "Page Not Found"} />
      )}
    </header>
  );
}
