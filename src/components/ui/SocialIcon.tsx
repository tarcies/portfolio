import styles from "./SocialIcon.module.css";
import { SocialIcon as SI } from "react-social-icons";

interface input {
  url: string;
  fgColor?: string;
  bgColor?: string;
  borderRadius?: string;
}

export function SocialIcon({
  url,
  fgColor = "var(--text-primary)",
  bgColor = "var(--surface-raised)",
  borderRadius = "var(--radius-md)",
}: input) {
  return (
    <div className={styles.icon}>
      <SI
        url={url}
        fgColor={fgColor}
        bgColor={bgColor}
        borderRadius={borderRadius}
      />
    </div>
  );
}
