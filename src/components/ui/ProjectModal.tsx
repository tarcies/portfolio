import styles from "./ProjectModal.module.css";
import type { Project } from "../sections/Projects";
import { Badge, Gap, TextBlock, ProgressBar, ImageBlock, Button } from ".";
import { useEffect, useRef } from "react";

export function ProjectModal({
  project,
  setSelectedItem,
}: {
  project: Project | undefined;
  setSelectedItem: Function;
}) {
  if (!project) return null;

  const gallery = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gallery.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return null;
      e.preventDefault();
      el.scrollLeft += ((e.deltaY / 100) ^ 0) * (el.clientWidth * 0.8);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <div className={styles.backdrop} onClick={() => setSelectedItem(null)}>
      <div className={`card ${styles.card}`}>
        <div className={styles.header}>
          <div className={`${styles.badge} ${styles["badge-offset"]}`}>
            {/* Balances flexbox and aligns the title to center */}
            <Badge type={project.btype}>{project.btext}</Badge>
          </div>
          <div className={styles.title}>
            <p className="display">{project.name}</p>
            <div className={`${styles.tech} label`}>
              {project.tech.join(" · ")}
            </div>
          </div>
          <div className={styles.badge}>
            <Badge type={project.btype}>{project.btext}</Badge>
          </div>
        </div>
        <div className={styles.gallery} ref={gallery}>
          {project.images?.map((i) => (
            <ImageBlock
              key={i}
              src={`/projects/${project.id}/${i}`}
              className={`${styles.image} ${project.images?.length === 1 && styles.solo}`}
            />
          ))}
        </div>
        <div className={styles.progress}>
          <ProgressBar progress={project.progress}>
            <div className={`h1 ${styles.label}`}>{`${project.progress}%`}</div>
          </ProgressBar>
        </div>
        {project.link && project.link !== "" && (
          <div className={styles.link}>
            <a href={project.link}>
              <Button variant="outline" className="h2">
                {project.link}
              </Button>
            </a>
          </div>
        )}
        <div className={styles.text}>
          {project.text?.map((t) => (
            <div key={t.subtitle}>
              <TextBlock level="h2" title={t.subtitle}>
                {t.body}
              </TextBlock>
              <Gap className={styles["text-gap"]}></Gap>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
