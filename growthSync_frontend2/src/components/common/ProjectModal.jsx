import React from "react";
import { X, Calendar, Edit3, Download } from "lucide-react";
import { C } from "../../theme/theme.js";
import styles from "../../pages/Projects/Projects.module.css"; 
import { getStatusStyle, getPlatformIcon } from "../../constants/projectConstants.jsx";

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  const handleDownload = () => {
    if (!project.image) return;
    const link = document.createElement('a');
    link.href = project.image;
    link.download = `${project.title.replace(/\s+/g, '_')}_Thumbnail.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}><X size={20} /></button>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {/* Left Side */}
          <div>
            <img src={project.image} alt="Thumbnail Preview" style={{ width: "100%", borderRadius: 12, border: `1px solid ${C.border}` }} />
            <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
              <button className={styles.actionBtnPrimary}><Edit3 size={16} /> Edit Details</button>
              <button className={styles.actionBtnSecondary} onClick={handleDownload}><Download size={16} /> Download</button>
            </div>
          </div>
          {/* Right Side */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              {getPlatformIcon(project.platformId, 28)}
              <h2 style={{ color: C.textPrimary, fontSize: 26, fontWeight: 800, margin: 0 }}>{project.title}</h2>
            </div>
            <div style={{ background: C.bgSidebar, padding: 18, borderRadius: 12, border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: C.textSecondary }}>Target Platform:</span>
                <span style={{ color: C.textPrimary, fontWeight: 600 }}>{project.platform}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: C.textSecondary }}>Current Status:</span>
                <span style={{ color: getStatusStyle(project.status).color, fontWeight: 700 }}>{project.status}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: C.textSecondary }}>Content Niche:</span>
                <span style={{ color: C.textPrimary, fontWeight: 500 }}>{project.niche}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: C.textSecondary }}>Date Created:</span>
                <span style={{ color: C.textPrimary, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                  <Calendar size={14} color={C.accent} /> {project.date}
                </span>
              </div>
            </div>
            <div style={{ marginTop: 24 }}>
              <h4 style={{ color: C.textPrimary, margin: "0 0 10px 0", fontSize: 15 }}>Project Overview</h4>
              <p style={{ color: C.textSecondary, fontSize: 13.5, lineHeight: 1.6 }}>
                Generated content specifically optimized for {project.platform}. This project includes the final thumbnail, 3 hook variations, and SEO-friendly tags related to {project.niche}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProjectModal;