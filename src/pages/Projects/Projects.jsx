import React, { useState, useEffect } from "react";
import { Search, Loader2 } from "lucide-react";
import axios from "axios";
import { C, font } from "../../theme/theme.js";
import styles from "./Projects.module.css";

// Dummy data import kar rahe hain fallback ke liye
import { dummyProjects } from "../../constants/projectConstants.jsx";
import ProjectCard from "../../components/common/ProjectCard.jsx";
import ProjectModal from "../../components/common/ProjectModal.jsx";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null); 

  // 🔥 BACKEND FETCH WITH FALLBACK LOGIC
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      
      if (!token) {
        // Agar token nahi hai (user login nahi hai), toh dummy data dikhao
        setProjects(dummyProjects);
        setLoading(false);
        return;
      }

      const response = await axios.get("/api/projects", {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Check: Agar backend se real data aaya hai aur array khali nahi hai
      if (response.data && response.data.length > 0) {
        setProjects(response.data);
      } else {
        // Agar array khali hai (user naya hai), toh default 4 projects dikhao
        setProjects(dummyProjects);
      }
      
    } catch (error) {
      console.error("Failed to fetch projects:", error);
      // Agar backend band hai ya error aayi, toh bhi UI khali na rahe, dummy dikha do
      setProjects(dummyProjects);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Search & Filter Logic (Dono Real aur Dummy data par kaam karega)
  const filteredProjects = projects.filter((p) => {
    const title = p.title || p.topic || "";
    const matchesSearch = title.toLowerCase().includes(search.toLowerCase());
    
    const dbStatus = (p.status || "draft").toLowerCase().replace("-", " ");
    const filterStatus = filter.toLowerCase().replace("-", " ");
    
    const matchesFilter = filter === "All" || dbStatus === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ fontFamily: font, animation: "fadeIn 0.3s" }}>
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

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: "50px 0" }}>
          <Loader2 className="animate-spin text-brand-accent" size={40} />
        </div>
      ) : filteredProjects.length === 0 ? (
        <div style={{ color: C.textSecondary, textAlign: "center", padding: "40px 0" }}>
          No projects found matching your criteria.
        </div>
      ) : (
        <div className={styles.projectsGrid}>
          {filteredProjects.map(project => (
            <ProjectCard 
              // key me project._id (real) ya project.id (dummy) use karenge
              key={project._id || project.id} 
              project={project} 
              onClick={(data) => setSelectedProject(data)} 
            />
          ))}
        </div>
      )}

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)}
          refreshProjects={fetchProjects}
        />
      )}
    </div>
  );
};

export default Projects;

// import React, { useState } from "react";
// import { Search } from "lucide-react";
// import { C, font } from "../../theme/theme.js";
// import styles from "./Projects.module.css";
// import ProjectCard from "../../components/common/ProjectCard.jsx";
// import ProjectModal from "../../components/common/ProjectModal.jsx";
// import useProjects from "../../hooks/useProjects.js";
// import ProjectsSkeleton from "../../components/common/ProjectsSkeleton.jsx";

// const Projects = () => {
//   const { projects, loading, deleteProject } = useProjects();

//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");
//   const [selectedProject, setSelectedProject] = useState(null);

//   const filteredProjects = projects.filter((project) => {
//     const matchesSearch = project.title
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     const matchesFilter =
//       filter === "All" || project.status === filter;

//     return matchesSearch && matchesFilter;
//   });

//   return (
//     <div style={{ fontFamily: font, animation: "fadeIn 0.3s" }}>

//       {/* Header same as before */}

//       <div className={styles.projectsGrid}>
//         {loading ? (
//           <ProjectsSkeleton />
//         ) : filteredProjects.length === 0 ? (
//           <p style={{ color: C.textSecondary }}>No projects found.</p>
//         ) : (
//           filteredProjects.map((project) => (
//             <ProjectCard
//               key={project._id}
//               project={project}
//               onClick={(data) => setSelectedProject(data)}
//             />
//           ))
//         )}
//       </div>

//       {selectedProject && (
//         <ProjectModal
//           project={selectedProject}
//           onClose={() => setSelectedProject(null)}
//           onDelete={deleteProject}
//         />
//       )}
//     </div>
//   );
// };

// export default Projects;


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Search } from "lucide-react";
// import { C, font } from "../../theme/theme.js";
// import styles from "./Projects.module.css";

// import ProjectCard from "../../components/common/ProjectCard.jsx";
// import ProjectModal from "../../components/common/ProjectModal.jsx";

// const Projects = () => {
//   const [projects, setProjects] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");
//   const [selectedProject, setSelectedProject] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const token = localStorage.getItem("token");

//   // 🔥 FETCH PROJECTS FROM BACKEND
//   const fetchProjects = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("/api/projects", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       setProjects(res.data);
//     } catch (error) {
//       console.error("Fetch failed", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   // 🔎 FILTER + SEARCH LOGIC
//   const filteredProjects = projects.filter((project) => {
//     const matchesSearch = project.title
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     const matchesFilter =
//       filter === "All" || project.status === filter;

//     return matchesSearch && matchesFilter;
//   });

//   return (
//     <div style={{ fontFamily: font, animation: "fadeIn 0.3s" }}>

//       {/* ─── Header Area ─── */}
//       <div className={styles.headerArea}>
//         <div>
//           <h1 style={{ color: C.textPrimary, fontSize: 32, fontWeight: 800 }}>
//             Projects
//           </h1>
//           <p style={{ color: C.textSecondary, fontSize: 14.5 }}>
//             Manage your content workflows and AI-generated assets.
//           </p>
//         </div>

//         <div className={styles.searchFilterGroup}>
//           <div style={{ position: "relative" }}>
//             <Search size={18}
//               style={{ position: "absolute", left: 12, top: 10, color: C.textSecondary }}
//             />
//             <input
//               type="text"
//               placeholder="Search projects..."
//               className={styles.searchInput}
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>

//           <select
//             className={styles.filterSelect}
//             value={filter}
//             onChange={(e) => setFilter(e.target.value)}
//           >
//             <option value="All">Filter: All</option>
//             <option value="Draft">Draft</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Published">Published</option>
//           </select>
//         </div>
//       </div>

//       {/* ─── Grid Render ─── */}
//       <div className={styles.projectsGrid}>
//         {loading ? (
//           <p style={{ color: C.textSecondary }}>Loading...</p>
//         ) : filteredProjects.length === 0 ? (
//           <p style={{ color: C.textSecondary }}>No projects found.</p>
//         ) : (
//           filteredProjects.map((project) => (
//             <ProjectCard
//               key={project._id}
//               project={project}
//               onClick={(data) => setSelectedProject(data)}
//             />
//           ))
//         )}
//       </div>

//       {/* ─── Modal Render ─── */}
//       {selectedProject && (
//         <ProjectModal
//           project={selectedProject}
//           onClose={() => setSelectedProject(null)}
//           onRefresh={fetchProjects}
//         />
//       )}
//     </div>
//   );
// };

// export default Projects;























// import React, { useState } from "react";
// import { Search } from "lucide-react";
// import { C, font } from "../../theme/theme.js";
// import styles from "./Projects.module.css";

// // Importing modular components & data
// import { dummyProjects } from "../../constants/projectConstants.jsx";
// import ProjectCard from "../../components/common/ProjectCard.jsx";
// import ProjectModal from "../../components/common/ProjectModal.jsx";

// const Projects = () => {
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");
//   const [selectedProject, setSelectedProject] = useState(null); 

//   return (
//     <div style={{ fontFamily: font, animation: "fadeIn 0.3s" }}>
      
//       {/* ─── Header Area ─── */}
//       <div className={styles.headerArea}>
//         <div>
//           <h1 style={{ color: C.textPrimary, fontSize: 32, fontWeight: 800, margin: 0, letterSpacing: "-0.5px" }}>Projects</h1>
//           <p style={{ color: C.textSecondary, fontSize: 14.5, marginTop: 8 }}>Manage your content workflows and AI-generated assets.</p>
//         </div>

//         <div className={styles.searchFilterGroup}>
//           <div style={{ position: "relative" }}>
//             <Search size={18} style={{ position: "absolute", left: 12, top: 10, color: C.textSecondary }} />
//             <input 
//               type="text" 
//               placeholder="Search projects..." 
//               className={styles.searchInput}
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
          
//           <select className={styles.filterSelect} value={filter} onChange={(e) => setFilter(e.target.value)}>
//             <option value="All">Filter: All</option>
//             <option value="Draft">Draft</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Published">Published</option>
//           </select>
//         </div>
//       </div>

//       {/* ─── Grid Render ─── */}
//       <div className={styles.projectsGrid}>
//         {dummyProjects.map(project => (
//           <ProjectCard 
//             key={project.id} 
//             project={project} 
//             onClick={(data) => setSelectedProject(data)} 
//           />
//         ))}
//       </div>

//       {/* ─── Modal Render ─── */}
//       {selectedProject && (
//         <ProjectModal 
//           project={selectedProject} 
//           onClose={() => setSelectedProject(null)} 
//         />
//       )}
      
//     </div>
//   );
// };

// export default Projects;