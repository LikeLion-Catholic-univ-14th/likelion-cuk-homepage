import { useEffect, useState } from "react";
import styles from "./Section.module.css";

const ProjectItem = ({ img, imageFit, name, des, longDes, members, type }) => {
  const [isOpen, setIsOpen] = useState(false);
  const types = (Array.isArray(type) ? type : [type]).filter(Boolean);

  const typeChips = (
    <div className={styles.typeChipList}>
      {types.map((t) => (
        <span key={t} className={styles.typeChip}>
          {t}
        </span>
      ))}
    </div>
  );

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
          {img && (
            <img
              className={
                imageFit === "contain" ? styles.containImage : undefined
              }
              src={img}
            />
          )}
        </div>
        <div className={styles.textContainer}>
          <span className={styles.serviceName}>{name}</span>
          <span className={styles.serviceDes}>{des}</span>
          {typeChips}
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
            {img ? (
              <img
                className={`${styles.modalImage}${
                  imageFit === "contain" ? ` ${styles.containImage}` : ""
                }`}
                src={img}
              />
            ) : (
              <div className={`${styles.modalImage} ${styles.emptyImage}`} />
            )}
            <div className={styles.modalContent}>
              {typeChips}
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
