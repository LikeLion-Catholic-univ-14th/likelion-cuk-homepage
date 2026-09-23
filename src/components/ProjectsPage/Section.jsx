import styles from "./Section.module.css";
import FadeUp from "../FadeUp";
import ProjectItem from "./ProjectItem";
import projects from "./projects";

const Section = () => {
  return (
    <div className={styles.container}>
      <FadeUp className={styles.section}>
        <span className={styles.engTitle}>PROJECTS</span>
        <span className={styles.korTitle}>프로젝트 아카이브</span>
        <span className={styles.chip}>14기</span>
      </FadeUp>
      <FadeUp className={styles.section2}>
        {projects.map((project) => (
          <ProjectItem key={project.id} {...project} />
        ))}
      </FadeUp>
    </div>
  );
};

export default Section;
