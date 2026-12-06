import styles from "./About.module.css";
import { ImageBlock, TextBlock } from "../ui";

export function About() {
  return (
    <div className={styles.main}>
      <div className={`${styles.row}`}>
        <TextBlock level="h2" title="Hello World" className={styles.text}>
          I'm a bachelor of ICT and full-stack developer, currently building a
          live production web application (PERN stack) for a Sunshine Coast
          business, including front-end, back-end, database design and admin
          tooling.
        </TextBlock>
      </div>
      <div className={`${styles.row}`}>
        <TextBlock level="h2" title="Early Education" className={styles.text}>
          Our middle school was one of the most technologically advanced in the
          country, which is where I got into IT. It's where I learned web
          development (HTML/CSS/JS), 3D modelling with SketchUp (which led to
          communication with the city architect and subsequent reconstruction of
          a nearby city park), and the basics of programming using Scratch (with
          which I've won a regional programming competition).
          <br />
          <br />I then studied at a Cisco-accredited Technical High School,
          where I learned web development, database applications (MySQL),
          programming (C#, PHP, Java), game development (Unity), 3D modelling
          and animation (Blender), and completed a 3-year instructor-led Cisco
          CCNA course teaching me network design and engineering. During this
          time, I've also picked up electronics and microcontroller programming
          (Arduino, soldering), which have earned me 1st place in a regional
          microcontroller competition.
        </TextBlock>
        <ImageBlock src="about/machovka.jpg" aspectRatio="4/5"></ImageBlock>
      </div>
      <div className={`${styles.row} ${styles.reverse}`}>
        <TextBlock level="h2" title="University" className={styles.text}>
          I passed my high school with honours, obtained an IELTS overall band
          score of 7.5, and continued my studies at the University of the
          Sunshine Coast in Australia. Here, the key areas of study include OOP
          programming, database design, computer networks, cybersecurity, system
          analysis and design, data science and visualisation using R and Power
          BI, and project management.
          <br />
          <br />
          I've earned industry certifications from Cisco, Microsoft, and ITS,
          and secured a self-driven internship as a web developer for a small,
          local minibus hire company with a driver, which has led me to
          self-study the PERN stack and website management using Cloudflare. I
          finished my studies with an amazing capstone group project for a
          high-value client. This Novemeber, I finished my studies with GPA
          6.8/7.
        </TextBlock>
        <ImageBlock src="about/unisc.jpg" aspectRatio="4/5"></ImageBlock>
      </div>
      <div className={`${styles.row} ${styles.column}`}>
        <TextBlock level="h2" title="Hobbies" className={styles.text}>
          In my spare time, I enjoy 3D modelling with Blender, editing videos
          with DaVinci Resolve, 3D printing, and electrical engineering +
          soldering using different controllers, such as Arduino, ESP32, and
          Raspberry Pi.
        </TextBlock>
        <div className={styles.gallery}>
          <ImageBlock src="about/hardware.jpg" aspectRatio="10/7"></ImageBlock>
          <ImageBlock src="about/tea.png" aspectRatio="10/7"></ImageBlock>
          <ImageBlock src="about/pomo1.jpg" aspectRatio="10/7"></ImageBlock>
          <ImageBlock src="about/pomo2.jpg" aspectRatio="10/7"></ImageBlock>
        </div>
      </div>
    </div>
  );
}
