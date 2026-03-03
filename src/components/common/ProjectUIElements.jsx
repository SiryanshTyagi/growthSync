import React from "react";
import { C } from "../../theme/theme.js";
import { getStatusStyle } from "../../constants/projectConstants.jsx";

// 1. Status Badge
export const StatusBadge = ({ status }) => {
  const style = getStatusStyle(status);
  return (
    <span style={{ 
      background: style.bg, color: style.color, 
      padding: "4px 12px", borderRadius: "50px", 
      fontSize: 11, fontWeight: 700, textTransform: "capitalize" 
    }}>
      {status}
    </span>
  );
};

// 2. Info Row (Label: Value)
export const InfoRow = ({ label, value, icon }) => (
  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, alignItems: "center" }}>
    <span style={{ color: C.textSecondary }}>{label}:</span>
    <span style={{ color: C.textPrimary, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
      {icon} {value}
    </span>
  </div>
);

// 3. Modal Section Helper
export const ProjectOverview = ({ platform, niche }) => (
  <div style={{ marginTop: 24 }}>
    <h4 style={{ color: C.textPrimary, margin: "0 0 10px 0", fontSize: 15 }}>Project Overview</h4>
    <p style={{ color: C.textSecondary, fontSize: 13.5, lineHeight: 1.6 }}>
      Optimized for {platform}. Includes final thumbnail, 3 hooks, and SEO tags for {niche}.
    </p>
  </div>
);