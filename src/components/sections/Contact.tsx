import styles from "./Contact.module.css";
import { SocialIcon, Input, Button } from "../ui";

const SOCIALS = [
  {
    name: "Email",
    url: "mailto:me@tarcies.dev",
  },
  {
    name: "GitHub",
    url: "https://github.com/tarcies",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/tarcies/",
  },
  {
    name: "WakaTime",
    url: "https://wakatime.com/@tarcies",
  },
  {
    name: "Credly",
    url: "https://www.credly.com/users/tereza-prochazkova/",
  },
  {
    name: "TryHackMe",
    url: "https://tryhackme.com/p/tarcies",
  },
];

export function Contact() {
  const text = (
    <div className={styles.text}>
      <p className="display">{"Get in Touch"}</p>
      <p className="body">
        I've just finished my Bachelor of ICT and I'm ready to start straight
        away, with full Australian work rights until Dec 2028.
      </p>
      <p className="body">
        If you have a role or a project that needs a developer, I'd love to hear
        from you.
      </p>
    </div>
  );
  const socials = (
    <div className={styles.socials}>
      {SOCIALS.map((s) => (
        <a href={s.url}>
          <div className={styles["social-row"]}>
            <p className="h2">{s.name}</p>
            <SocialIcon url={s.url} />
          </div>
        </a>
      ))}
    </div>
  );

  const form = (
    <div className={styles.form}>
      <p className="h1">Contact Me</p>
      <form>
        <Input id="name" label="// Name" />
        <Input id="email" label="// Email" type="email" />
        <Input id="message" label="// Message" type="textarea" />
        <Button disabled>/*SOON*/</Button>
      </form>
    </div>
  );

  return (
    <div className={styles.page}>
      {text}
      {socials}
      {form}
    </div>
  );
}
