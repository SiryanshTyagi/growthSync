import React, { useState, useEffect } from "react";
import axios from "axios"; // 
import ProjectItem from "./ProjectItem";
import ProjectSkeleton from "./ProjectSkeleton"; // Import Skeleton

const RecentProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllUserProjects = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setLoading(false);
          return;
        }

        const response = await axios.get("/api/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.data) {
          setProjects(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch user projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllUserProjects();
  }, []);

  return (
    <section>
      <h3 className="text-brand-textPrimary text-sm font-bold mb-4">Your Projects</h3>

      {loading ? (
        <ProjectSkeleton /> // Spinner ki jagah ab Skeleton dikhega
      ) : projects.length === 0 ? (
        <div className="text-brand-textSecondary text-xs bg-brand-card p-4 rounded-lg border border-dashed border-brand-border">
          No projects found. Generate your first project to see it here!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, index) => (
            <ProjectItem key={project._id} project={project} index={index} />
          ))}
        </div>
      )}


    </section>
  );
};

export default RecentProjects;