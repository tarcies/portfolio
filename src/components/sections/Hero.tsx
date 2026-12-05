import styles from "./Hero.module.css";
import { Link } from "react-router";
import { pages } from "../../App";

export function Hero() {
  return (
    <div className={styles.circle}>
      {Object.entries(pages).map(([key, value]) => (
        <Link to={key}>
          <span>{value}</span>
        </Link>
      ))}
    </div>
  );
}
