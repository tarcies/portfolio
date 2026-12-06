import styles from "./Resume.module.css";

export function Resume() {
  return (
    <iframe
      src="/resume.pdf"
      className={styles.resume}
      title="PDF Document Viewer"
    ></iframe>
  );
}
