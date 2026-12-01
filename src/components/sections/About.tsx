import { ImageBlock, TextBlock } from "../ui";
import styles from "./About.module.css";

export function About() {
  return (
    <div className={styles.main}>
      <div className={`${styles.row}`}>
        <TextBlock level="h2" title="Hello World" className={styles.text}>
          Lorem ipsum dolor sit amet consectetur adipiscing elit anim officia
          quo animi et in temporibus qui mollit laboris in proident minus libero
          aut expedita sit optio dolore qui dolorum dolore sint eu tempor facere
          harum fugiat repellendus est soluta vel ullamco voluptas non
          incididunt eligendi non laboris sint temporibus dolore.
        </TextBlock>
      </div>
      <div className={`${styles.row}`}>
        <TextBlock level="h2" title="Hello World" className={styles.text}>
          Lorem ipsum dolor sit amet consectetur adipiscing elit anim officia
          quo animi et in temporibus qui mollit laboris in proident minus libero
          aut expedita sit optio dolore qui dolorum dolore sint eu tempor facere
          harum fugiat repellendus est soluta vel ullamco voluptas non
          incididunt eligendi non laboris sint temporibus dolore.
          <br />
          <br />
          Lorem ipsum dolor sit amet consectetur adipiscing elit anim officia
          quo animi et in temporibus qui mollit laboris in proident minus libero
          aut expedita sit optio dolore qui dolorum dolore sint eu tempor facere
          harum fugiat repellendus est soluta vel ullamco voluptas non
          incididunt eligendi non laboris sint temporibus dolore.
        </TextBlock>
        <ImageBlock
          src="projects/1/thumbnail.jpg"
          aspectRatio="4/5"
        ></ImageBlock>
      </div>
      <div className={`${styles.row} ${styles.reverse}`}>
        <TextBlock level="h2" title="Hello World" className={styles.text}>
          Lorem ipsum dolor sit amet consectetur adipiscing elit anim officia
          quo animi et in temporibus qui mollit laboris in proident minus libero
          aut expedita sit optio dolore qui dolorum dolore sint eu tempor facere
          harum fugiat repellendus est soluta vel ullamco voluptas non
          incididunt eligendi non laboris sint temporibus dolore.
        </TextBlock>
        <ImageBlock
          src="projects/2/thumbnail.jpg"
          aspectRatio="3/2"
        ></ImageBlock>
      </div>
      <div className={`${styles.row}`}>
        <TextBlock level="h2" title="Hello World" className={styles.text}>
          Lorem ipsum dolor sit amet consectetur adipiscing elit anim officia
          quo animi et in temporibus qui mollit laboris in proident minus libero
          aut expedita sit optio dolore qui dolorum dolore sint eu tempor facere
          harum fugiat repellendus est soluta vel ullamco voluptas non
          incididunt eligendi non laboris sint temporibus dolore.
        </TextBlock>
      </div>
      <div className={`${styles.row}`}>
        <ImageBlock
          src="projects/1/thumbnail.jpg"
          aspectRatio="16/7"
        ></ImageBlock>
      </div>
    </div>
  );
}
