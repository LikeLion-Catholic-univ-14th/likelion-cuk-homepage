import { useEffect, useState } from "react";
import styles from "./Section.module.css";

const ProjectItem = ({ img, imageFit, name, des, longDes, members, type }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <button
        className={styles.itemContainer}
        type="button"
        onClick={() => setIsOpen(true)}
      >
        <div className={styles.imgWrapper}>
          <img
            className={imageFit === "contain" ? styles.containImage : undefined}
            src={img}
          />
        </div>
        <div className={styles.textContainer}>
          <span className={styles.serviceName}>{name}</span>
          <span className={styles.serviceDes}>{des}</span>
          <span className={styles.typeChip}>{type}</span>
        </div>
      </button>

      {isOpen && (
        <div
          className={styles.modalBackdrop}
          role="presentation"
          onClick={() => setIsOpen(false)}
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-title-${name}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="팝업 닫기"
            >
              ×
            </button>
            <img
              className={`${styles.modalImage}${
                imageFit === "contain" ? ` ${styles.containImage}` : ""
              }`}
              src={img}
            />
            <div className={styles.modalContent}>
              <span className={styles.typeChip}>{type}</span>
              <p className={styles.modalTitle} id={`project-title-${name}`}>
                {name}
              </p>
              <p className={styles.modalDes}>{longDes}</p>
              <p className={styles.modalLabel}>팀원</p>
              <p className={styles.members}>{members.join(" · ")}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectItem;
