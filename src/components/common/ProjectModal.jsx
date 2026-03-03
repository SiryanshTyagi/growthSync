import React, { useState } from "react";
import { X, Calendar, Edit3, Download, Trash2, Loader2 } from "lucide-react";
import axios from "axios";
import { C } from "../../theme/theme.js";
import styles from "../../pages/Projects/Projects.module.css"; 
import { getStatusStyle, getPlatformIcon, getPlatformId } from "../../constants/projectConstants.jsx";

const ProjectModal = ({ project, onClose, refreshProjects }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!project) return null;

  const statusInfo = getStatusStyle(project.status);
  const platformId = getPlatformId(project.platform);
  const formattedDate = new Date(project.createdAt).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric"
  });
  const imageUrl = project.thumbnailUrl || "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=500&auto=format&fit=crop";

  const handleDownload = () => {
    if (!project.thumbnailUrl) return alert("No thumbnail generated to download!");
    const link = document.createElement('a');
    link.href = project.thumbnailUrl;
    link.download = `${(project.title || "Project").replace(/\s+/g, '_')}_Thumbnail.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 🔥 BACKEND DELETE LOGIC
// 🔥 BACKEND DELETE LOGIC
  const handleDelete = async () => {
    // Check if it's a dummy project (dummy projects lack an _id string from MongoDB)
    if (!project._id) {
      alert("This is a demo project and cannot be deleted from the database.");
      return;
    }

    const confirmDelete = window.confirm("Are you sure you want to delete this project? This cannot be undone.");
    if (!confirmDelete) return;

    try {
      setIsDeleting(true);
      const token = localStorage.getItem("token");
      await axios.delete(`/api/projects/${project._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      onClose(); // Modal band karo
      refreshProjects(); // Main list naye data ke sath load karo
    } catch (error) {
      console.error("Failed to delete project:", error);
      alert("Failed to delete project. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}><X size={20} /></button>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {/* Left Side: Image & Actions */}
          <div>
            <div style={{ background: "#0f1923", borderRadius: 12, overflow: "hidden", border: `1px solid ${C.border}`, aspectRatio: "16/9", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img src={imageUrl} alt="Thumbnail Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            
            <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
              <button className={styles.actionBtnSecondary} onClick={handleDownload} style={{ flex: 1.5 }}>
                <Download size={16} /> Download
              </button>
              {/* Delete Button */}
              <button 
                onClick={handleDelete}
                disabled={isDeleting}
                style={{ flex: 1, background: "rgba(255, 69, 58, 0.1)", color: "#ff453a", border: "1px solid rgba(255, 69, 58, 0.3)", padding: "10px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", cursor: isDeleting ? "not-allowed" : "pointer", fontWeight: 600, transition: "0.2s" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 69, 58, 0.2)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255, 69, 58, 0.1)"}
              >
                {isDeleting ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />} Delete
              </button>
            </div>
          </div>

          {/* Right Side: Data */}
          <div style={{ maxHeight: "400px", overflowY: "auto", paddingRight: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              {getPlatformIcon(platformId, 28)}
              <h2 style={{ color: C.textPrimary, fontSize: 24, fontWeight: 800, margin: 0, lineHeight: 1.2 }}>
                {project.title || project.topic || "Untitled Project"}
              </h2>
            </div>
            
            <div style={{ background: C.bgSidebar, padding: 18, borderRadius: 12, border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: C.textSecondary }}>Target Platform:</span>
                <span style={{ color: C.textPrimary, fontWeight: 600, textTransform: "capitalize" }}>{project.platform || "Web"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: C.textSecondary }}>Current Status:</span>
                <span style={{ color: statusInfo.color, fontWeight: 700 }}>{statusInfo.label}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: C.textSecondary }}>Content Niche:</span>
                <span style={{ color: C.textPrimary, fontWeight: 500 }}>{project.niche || "General"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span style={{ color: C.textSecondary }}>Date Created:</span>
                <span style={{ color: C.textPrimary, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                  <Calendar size={14} color={C.accent} /> {formattedDate}
                </span>
              </div>
            </div>

            {/* Backend se aayi Script ya Description dikhao */}
            <div style={{ marginTop: 24 }}>
              <h4 style={{ color: C.textPrimary, margin: "0 0 10px 0", fontSize: 15, display: "flex", alignItems: "center", gap: 8 }}>
                <Edit3 size={16} color={C.accent}/> Script / Overview
              </h4>
              <div style={{ color: C.textSecondary, fontSize: 13.5, lineHeight: 1.6, background: "rgba(255,255,255,0.02)", padding: 12, borderRadius: 8, border: `1px solid ${C.border}` }}>
                {project.script || project.description || "No script generated yet. Use the AI Content Generator."}
              </div>
            </div>

            {project.hashtags && project.hashtags.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <h4 style={{ color: C.textPrimary, margin: "0 0 10px 0", fontSize: 13 }}>Tags</h4>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {project.hashtags.map((tag, idx) => (
                    <span key={idx} style={{ background: C.bgSidebar, color: C.textSecondary, padding: "4px 10px", borderRadius: 50, fontSize: 11, border: `1px solid ${C.border}` }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;