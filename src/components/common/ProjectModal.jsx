import React, { useState } from "react";
import axios from "axios";
import { X, Save, Loader2 } from "lucide-react";
import { C } from "../../theme/theme.js";

const ProjectModal = ({ project, onClose, onUpdate }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [editData, setEditData] = useState({
    title: project.title,
    status: project.status
  });

  // API Call to Update Project
  const handleUpdate = async () => {
    try {
      setIsUpdating(true);
      const token = localStorage.getItem("token");
      
      // router.put("/:id", ...) ko call kar rahe hain
      await axios.put(`/api/projects/${project._id}`, editData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("Project updated successfully!");
      onUpdate(); // Parent component ko batane ke liye ki data change hua hai
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update project");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#121212] border border-white/10 p-6 rounded-2xl w-full max-w-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/50 hover:text-white">
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold mb-6 text-white">Edit Project</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <img src={project.image} className="rounded-lg w-full border border-white/5" alt="Preview" />
          
          <div className="flex flex-col gap-4">
            {/* Title Input */}
            <div>
              <label className="text-xs text-gray-400 block mb-1">Project Title</label>
              <input 
                className="w-full bg-white/5 border border-white/10 p-2 rounded text-white outline-none focus:border-cyan-500"
                value={editData.title}
                onChange={(e) => setEditData({...editData, title: e.target.value})}
              />
            </div>

            {/* Status Select */}
            <div>
              <label className="text-xs text-gray-400 block mb-1">Status</label>
              <select 
                className="w-full bg-white/5 border border-white/10 p-2 rounded text-white outline-none"
                value={editData.status}
                onChange={(e) => setEditData({...editData, status: e.target.value})}
              >
                <option value="draft">Draft</option>
                <option value="in-progress">In Progress</option>
                <option value="scheduled">Scheduled</option>
                <option value="published">Published</option>
              </select>
            </div>

            <button 
              onClick={handleUpdate}
              disabled={isUpdating}
              className="mt-4 flex items-center justify-center gap-2 bg-cyan-500 text-black font-bold p-3 rounded-lg hover:bg-cyan-400 transition-all disabled:opacity-50"
            >
              {isUpdating ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;