import React from "react";
import { C } from "../../theme/theme.js";
import styles from "../../pages/Projects/Projects.module.css"; 
import { getStatusStyle, getPlatformIcon } from "../../constants/projectConstants.jsx";

const ProjectCard = ({ project, onClick }) => {
  const statusStyle = getStatusStyle(project.status);
  return (
    <div className={styles.card} onClick={() => onClick(project)}>
      <div className={styles.cardImageWrapper}>
        <img src={project.image} alt={project.title} className={styles.cardImage} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <h3 style={{ color: C.textPrimary, fontSize: 16, fontWeight: 700, margin: 0, flex: 1 }}>{project.title}</h3>
        <span style={{ background: statusStyle.bg, color: statusStyle.color, padding: "4px 10px", borderRadius: "50px", fontSize: 11, fontWeight: 600 }}>
          {project.status}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, color: C.textSecondary, fontSize: 13, marginBottom: 12 }}>
        {getPlatformIcon(project.platformId)} {project.platform}
      </div>
      <div style={{ color: C.textMuted, fontSize: 12, borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
        Last edited: {project.date}
      </div>
    </div>
  );
};
export default ProjectCard;