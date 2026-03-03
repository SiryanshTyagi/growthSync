import React, { useState, useEffect } from "react";
import axios from "axios";
import ProjectCard from "../../components/common/ProjectCard";
import ProjectModal from "../../components/common/ProjectModal";
import { Loader2 } from "lucide-react";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  // 1. Fetch All Projects from Backend
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await axios.get("/api/projects", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(response.data); // Assuming backend returns array
    } catch (error) {
      console.error("Error fetching projects:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // 2. Refresh list after Update
  const handleUpdateSuccess = () => {
    setSelectedProject(null);
    fetchProjects(); // Data refresh karne ke liye
  };

  if (loading) return <Loader2 className="animate-spin mx-auto mt-20" />;

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <ProjectCard 
            key={proj._id} 
            project={proj} 
            onClick={() => setSelectedProject(proj)} 
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
          onUpdate={handleUpdateSuccess} 
        />
      )}
    </div>
  );
};

export default Projects;