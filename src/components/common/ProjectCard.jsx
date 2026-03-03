import React from "react";
import { C } from "../../theme/theme.js";
import styles from "../../pages/Projects/Projects.module.css"; 
import { getStatusStyle, getPlatformIcon, getPlatformId } from "../../constants/projectConstants.jsx";

const ProjectCard = ({ project, onClick }) => {
  const statusInfo = getStatusStyle(project.status);
  const platformId = getPlatformId(project.platform);
  
  // Format Date (e.g., Feb 12, 2026)
  const formattedDate = new Date(project.createdAt).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });

  // Fallback image agar thumbnail generate na hua ho
  const imageUrl = project.thumbnailUrl || "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=500&auto=format&fit=crop";

  return (
    <div className={styles.card} onClick={() => onClick(project)}>
      <div className={styles.cardImageWrapper}>
        <img src={imageUrl} alt={project.title} className={styles.cardImage} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <h3 style={{ color: C.textPrimary, fontSize: 16, fontWeight: 700, margin: 0, flex: 1, display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {project.title || project.topic || "Untitled Project"}
        </h3>
        <span style={{ background: statusInfo.bg, color: statusInfo.color, padding: "4px 10px", borderRadius: "50px", fontSize: 11, fontWeight: 600 }}>
          {statusInfo.label}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, color: C.textSecondary, fontSize: 13, marginBottom: 12, textTransform: "capitalize" }}>
        {getPlatformIcon(platformId)} {project.platform || "Web"}
      </div>
      <div style={{ color: C.textMuted, fontSize: 12, borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
        Created: {formattedDate}
      </div>
    </div>
  );
};

export default ProjectCard;