import React, { useState } from "react";
import { Search } from "lucide-react";
import { C, font } from "../../theme/theme.js";
import styles from "./Projects.module.css";

// Importing modular components & data
import { dummyProjects } from "../../constants/projectConstants.jsx";
import ProjectCard from "../../components/common/ProjectCard.jsx";
import ProjectModal from "../../components/common/ProjectModal.jsx";

const Projects = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null); 

  return (
    <div style={{ fontFamily: font, animation: "fadeIn 0.3s" }}>
      
      {/* ─── Header Area ─── */}
      <div className={styles.headerArea}>
        <div>
          <h1 style={{ color: C.textPrimary, fontSize: 32, fontWeight: 800, margin: 0, letterSpacing: "-0.5px" }}>Projects</h1>
          <p style={{ color: C.textSecondary, fontSize: 14.5, marginTop: 8 }}>Manage your content workflows and AI-generated assets.</p>
        </div>

        <div className={styles.searchFilterGroup}>
          <div style={{ position: "relative" }}>
            <Search size={18} style={{ position: "absolute", left: 12, top: 10, color: C.textSecondary }} />
            <input 
              type="text" 
              placeholder="Search projects..." 
              className={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <select className={styles.filterSelect} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">Filter: All</option>
            <option value="Draft">Draft</option>
            <option value="In Progress">In Progress</option>
            <option value="Published">Published</option>
          </select>
        </div>
      </div>

      {/* ─── Grid Render ─── */}
      <div className={styles.projectsGrid}>
        {dummyProjects.map(project => (
          <ProjectCard 
            key={project.id} 
            project={project} 
            onClick={(data) => setSelectedProject(data)} 
          />
        ))}
      </div>

      {/* ─── Modal Render ─── */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
      
    </div>
  );
};

export default Projects;