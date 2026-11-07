import { useState } from "react";
import styles from "./Section.module.css";
import FadeUp from "../FadeUp";
import ProjectItem from "./ProjectItem";
import projects from "./projects";

// 필터 버튼 순서. 여기 없는 type은 데이터에 처음 나온 순서대로 뒤에 붙습니다.
const TYPE_ORDER = [
  "중앙 해커톤",
  "중앙 아이디어톤",
  "CUK 혁신 아이디어톤",
  "외부 대회",
  "토이 프로젝트",
  "프백 연합세션",
];

const ALL = "전체";

const getTypes = (project) =>
  (Array.isArray(project.type) ? project.type : [project.type]).filter(
    Boolean,
  );

const usedTypes = [...new Set(projects.flatMap(getTypes))];
const filterTypes = [
  ALL,
  ...TYPE_ORDER.filter((type) => usedTypes.includes(type)),
  ...usedTypes.filter((type) => !TYPE_ORDER.includes(type)),
];

const Section = () => {
  const [selectedType, setSelectedType] = useState(ALL);

  const filteredProjects =
    selectedType === ALL
      ? projects
      : projects.filter((project) =>
          getTypes(project).includes(selectedType),
        );

  return (
    <div className={styles.container}>
      <FadeUp className={styles.section}>
        <span className={styles.engTitle}>PROJECTS</span>
        <span className={styles.korTitle}>프로젝트 아카이브</span>
        <span className={styles.chip}>14기</span>
      </FadeUp>
      <FadeUp className={styles.filterBar}>
        {filterTypes.map((type) => (
          <button
            key={type}
            type="button"
            className={`${styles.filterButton}${
              selectedType === type ? ` ${styles.filterButtonActive}` : ""
            }`}
            aria-pressed={selectedType === type}
            onClick={() => setSelectedType(type)}
          >
            {type}
          </button>
        ))}
      </FadeUp>
      <FadeUp className={styles.section2}>
        {filteredProjects.map((project) => (
          <ProjectItem key={project.id} {...project} />
        ))}
      </FadeUp>
    </div>
  );
};

export default Section;
