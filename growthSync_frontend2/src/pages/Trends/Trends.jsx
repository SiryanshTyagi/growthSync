import React, { useState } from "react";
import { 
  Youtube, Heart, MessageSquare, TrendingUp, 
  Bookmark, Plus, Clock 
} from "lucide-react";
import { C, font } from "../../theme/theme.js";
import styles from "./Trends.module.css"; 

const dummyTrends = [
  { id: 1, title: "AI Replacing Entry-Level Jobs", score: 87, likes: "1.3K", comments: "130", growth: "+87%", tags: ["#ai", "#automation", "#jobs"] },
  { id: 2, title: "Remote Work Evolution", score: 79, likes: "1.0K", comments: "100", growth: "+33%", tags: ["#remotework", "#productivity", "#wfh"] },
  { id: 3, title: "Quantum Computing Breakthroughs", score: 92, likes: "3.5K", comments: "100", growth: "+37%", tags: ["#tech", "#science", "#quantum"] },
];

const platformTabs = [
  { id: 'yt', label: 'YouTube' },
  { id: 'yt_Music', label: 'YouTube Music' },
  { id: 'reddit', label: 'Reddit' },
  { id: 'X', label: 'X' },
];

const Trends = () => {
  const [activePlatform, setActivePlatform] = useState('yt');

  return (
    <div style={{ fontFamily: font, animation: "fadeIn 0.4s ease-out" }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ color: C.textPrimary, fontSize: 32, fontWeight: 800, margin: 0, letterSpacing: "-0.5px" }}>
          Explore Trends
        </h1>
        <p style={{ color: C.textSecondary, fontSize: 14.5, marginTop: 8, maxWidth: "550px" }}>
          Discover real-time high-performing topics across platforms.
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 32, marginBottom: 20, borderBottom: `1px solid ${C.border}` }}>
        {platformTabs.map(tab => {
          const isActive = activePlatform === tab.id;
          return (
            <div 
              key={tab.id}
              onClick={() => setActivePlatform(tab.id)}
              style={{
                display: "flex", gap: 10, alignItems: "center", paddingBottom: 12, cursor: "pointer",
                borderBottom: isActive ? `2px solid ${C.accent}` : "2px solid transparent",
                transition: "all 0.2s"
              }}
            >
              <span style={{ 
                color: isActive ? C.accent : C.textSecondary, 
                fontSize: 14, fontWeight: isActive ? 600 : 400 
              }}>
                {tab.label} {isActive && "(ACTIVE)"}
              </span>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, padding: "0 2px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: C.textPrimary, fontSize: 13.5 }}>Niche</span>
          <select style={filterSelectStyle}>
            <option>Technology</option>
            <option>Design</option>
            <option>Marketing</option>
          </select>
        </div>
        <div style={{ color: C.textMuted, fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
          <Clock size={14} /> Last updated 45 min ago
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {dummyTrends.map((trend) => (
          <div key={trend.id} className={styles.trendCard}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
              <Youtube size={16} color={C.textSecondary} />
              <h3 style={{ color: C.textPrimary, fontSize: 16.5, fontWeight: 700, margin: 0, flex: 1 }}>{trend.title}</h3>
            </div>
            
            <div style={{ background: "#00E6C3", color: C.textDark, padding: "3px 12px", borderRadius: 50, fontSize: 10.5, display: "inline-block" }}>
              Trend Score: <strong>{trend.score}/100</strong>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "14px 0", color: C.textSecondary, fontSize: 12.5 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Heart size={14} /> {trend.likes}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><MessageSquare size={14} /> {trend.comments}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}><TrendingUp size={14} /> {trend.growth}</div>
            </div>

            <p style={{ color: C.textMuted, fontSize: 11, lineHeight: "1.4", margin: "14px 0 0 0" }}>
              Trending keywords / hashtags:<br />
              <span style={{color: C.textSecondary, fontStyle: "italic"}}>{trend.tags.join(" ")}</span>
            </p>

            <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
              <button className={styles.saveBtn}> <Bookmark size={15} /> Save </button>
              <button className={styles.projectBtn}> <Plus size={15} /> Add to Project </button>
            </div>
          </div>
        ))}

        
      </div>
    </div>
  );
};

const filterSelectStyle = {
  background: C.bgSidebar, border: `1px solid ${C.border}`, color: C.textPrimary, padding: "7px 14px",
  borderRadius: 8, fontSize: 13, outline: "none", cursor: "pointer", fontFamily: font
};

export default Trends;