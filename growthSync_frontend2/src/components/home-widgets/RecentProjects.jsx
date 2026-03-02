// import React from "react";
// import { Youtube, Copy, Minus, ExternalLink } from "lucide-react";

// const projects = [
//   { name: "Project Alpha", platform: "yt", status: "Published", badge: "Live", type: "teal" },
//   { name: "Beta Growth", platform: "circle", status: "Scheduled", badge: "Draft", type: "gray" },
//   { name: "Project Alpha", platform: "yt", status: "Published", badge: "Live", type: "teal" },
//   { name: "Beta Growth", platform: "circle", status: "Scheduled", badge: "Draft", type: "gray" },
// ];

// const RecentProjects = () => (
//   <section>
//     <h3 className="text-brand-textPrimary text-sm font-bold mb-4">Recent Projects</h3>
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//       {projects.map((p, i) => (
//         <div key={i} className="bg-brand-card border border-brand-border p-4 rounded-xl hover:bg-brand-cardHover transition-all group cursor-pointer">
//           <div className="flex justify-between items-start mb-4">
//             <div className="flex items-center gap-2">
//               <span className="text-brand-textPrimary font-bold text-sm">{p.name}</span>
//               {i === 0 ? <Copy size={12} className="text-brand-textSecondary/40" /> : <Minus size={12} className="text-brand-textSecondary/40" />}
//             </div>
//             <ExternalLink size={14} className="text-brand-textSecondary opacity-0 group-hover:opacity-100 transition-opacity" />
//           </div>
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-2 text-brand-textSecondary text-[11px]">
//               {p.platform === 'yt' ? <Youtube size={14} /> : <div className="w-2 h-2 rounded-full bg-brand-textSecondary" />}
//               {p.status}
//             </div>
//             <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${p.type === 'teal' ? 'bg-brand-accent/10 text-brand-accent border-brand-accent/20' : 'bg-white/5 text-brand-textSecondary border-white/10'}`}>
//               {p.badge}
//             </span>
//           </div>
//         </div>
//       ))}
//     </div>
//   </section>
// );

// export default RecentProjects;




import React, { useState, useEffect } from "react";
import { Youtube, Copy, Minus, ExternalLink, Loader2 } from "lucide-react";
import axios from "axios";

const RecentProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentProjects = async () => {
      try {
        // Backend ke route par request bhej rahe hain (Vite proxy ke through)
        const response = await axios.get('/api/projects/recent');
        
        // Agar response successfully aaya toh data set karo
        if (response.data && response.data.success) {
          setProjects(response.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch recent projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentProjects();
  }, []);

  // Database ke status ko UI colors/badges me convert karne ka helper
  const getBadgeStyling = (dbStatus) => {
    switch(dbStatus) {
      case 'published':
        return { badge: "Live", type: "teal" };
      case 'scheduled':
        return { badge: "Scheduled", type: "teal" };
      case 'in-progress':
        return { badge: "WIP", type: "gray" };
      default: // 'draft'
        return { badge: "Draft", type: "gray" };
    }
  };

  if (loading) {
    return (
      <section className="flex justify-center items-center h-32">
        <Loader2 className="animate-spin text-brand-accent" size={24} />
      </section>
    );
  }

  return (
    <section>
      <h3 className="text-brand-textPrimary text-sm font-bold mb-4">Recent Projects</h3>
      
      {projects.length === 0 ? (
        <div className="text-brand-textSecondary text-xs">No recent projects found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((p, i) => {
            const style = getBadgeStyling(p.status);
            
            return (
              <div key={p._id} className="bg-brand-card border border-brand-border p-4 rounded-xl hover:bg-brand-cardHover transition-all group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    {/* Database ka 'title' ya 'topic' dikha rahe hain */}
                    <span className="text-brand-textPrimary font-bold text-sm truncate w-32">
                      {p.title || p.topic || "Untitled Project"}
                    </span>
                    {i === 0 ? <Copy size={12} className="text-brand-textSecondary/40" /> : <Minus size={12} className="text-brand-textSecondary/40" />}
                  </div>
                  <ExternalLink size={14} className="text-brand-textSecondary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-brand-textSecondary text-[11px] capitalize">
                    {/* Platform icon logic */}
                    {p.platform === 'youtube' || p.platform === 'yt' ? <Youtube size={14} /> : <div className="w-2 h-2 rounded-full bg-brand-textSecondary" />}
                    {p.status}
                  </div>
                  
                  {/* Dynamic Badge Colors */}
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${style.type === 'teal' ? 'bg-brand-accent/10 text-brand-accent border-brand-accent/20' : 'bg-white/5 text-brand-textSecondary border-white/10'}`}>
                    {style.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default RecentProjects;