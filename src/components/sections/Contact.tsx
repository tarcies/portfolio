import { SocialIcon } from "../ui";
import styles from "./Contact.module.css";

// TODO: Merge contact and socials?
const SOCIALS = [
  {
    name: "GitHub",
    url: "https://github.com/tarcies",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/tarcies/",
  },
];

export function Contact() {
  const text = (
    <div className={styles.text}>
      <p className="display">{"Get in Touch"}</p>
      <p className="h2">{"I'd like to hear from you"}</p>
      <p className="body">
        {
          "Lorem ipsum dolor sit amet consectetur adipiscing elit anim officia quo animi"
        }
      </p>
    </div>
  );
  const contact = (
    <div className={styles.contact}>
      <p>{"me@tarcies.dev"}</p>
      <p>{"0405 *** 559"}</p>
    </div>
  );
  const socials = (
    <div className={styles.socials}>
      {SOCIALS.map((s) => (
        <div className={styles["social-row"]}>
          <span className="h2">{s.name}</span>
          <SocialIcon url={s.url} />
        </div>
      ))}
    </div>
  );
  const form = (
    <div className={`display ${styles.form}`}>{"/* FORM SOON */"}</div>
  );
  return (
    <div className={styles.page}>
      {text}
      {contact}
      {socials}
      {form}
    </div>
  );
}
