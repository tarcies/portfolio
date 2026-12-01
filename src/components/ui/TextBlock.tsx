import { Divider } from "./Divider";
import styles from "./TextBlock.module.css";

type input = {
  level?: string;
  title?: string;
  className?: string;
  children?: any;
};

export function TextBlock({ level = "h1", title, className, children }: input) {
  return (
    <div className={`${styles.p} ${className}`}>
      {title && (
        <div className={`${level} ${styles.title}`}>
          {title}
          <Divider></Divider>
        </div>
      )}
      {children && <p className="body">{children}</p>}
    </div>
  );
}
