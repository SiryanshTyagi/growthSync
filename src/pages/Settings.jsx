import React from "react";
import { Settings as SettingsIcon, User, Bell, Lock } from "lucide-react";
import { C, font } from "../theme/theme.js";

const Settings = () => (
  <div style={{ fontFamily: font }}>
    <h2 style={{ color: C.textPrimary, fontSize: 22, fontWeight: 700, display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
      <SettingsIcon color={C.accent} /> Settings
    </h2>
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {[ 
        { icon: User, label: "Account Information" },
        { icon: Bell, label: "Notification Preferences" },
        { icon: Lock, label: "Privacy & Security" }
      ].map((item, i) => (
        <div key={i} style={{ background: C.bgCard, padding: 16, borderRadius: 12, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 15, cursor: "pointer" }}>
          <item.icon size={20} color={C.accent} />
          <span style={{ color: C.textPrimary, fontSize: 14 }}>{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);
export default Settings;