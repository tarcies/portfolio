import styles from "./WIP.module.css";

export function WIP() {
  return (
    <div className={styles.wip}>
      <div className={styles.text}>
        <p className="body">{"WORK IN PROGRESS"}</p>
        <span className="body">
          {"In the meantime, checkout my "}
          <a href="https://ds.tarcies.dev">Design System</a>
        </span>
      </div>
    </div>
  );
}
