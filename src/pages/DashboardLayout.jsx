import React, { useState, useContext } from "react";
import { Context } from "../context/AuthContext.jsx"; 
import { C, font } from "../theme/theme.js";

import Topbar from "../components/layout/Topbar.jsx";
import Sidebar from "../components/layout/Sidebar.jsx";

import Home from "./Home.jsx";
import Trends from "./Trends/Trends.jsx"; 
import ContentGenerator from "./ContentGenerator/ContentGenerator.jsx"; 
import Projects from "./Projects/Projects.jsx"; 
import Schedule from "./Schedule.jsx"; 
import Settings from "./Settings.jsx";
import ThumbnailStudio from "./ThumbnailStudio/ThumbnailStudio.jsx";

const DashboardLayout = () => {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const { user } = useContext(Context);

  const renderContent = () => {
    switch (activeNav) {
      case "Dashboard": return <Home name={user?.name} />;
      case "Trends": return <Trends />;
      case "Content Generator": return <ContentGenerator />; 
      case "Thumbnail Studio": return <ThumbnailStudio />;
      case "Projects": return <Projects />;   
      case "Schedule": return <Schedule />;   
      case "Settings": return <Settings />;   
      default: return <Home name={user?.name} />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bgPage, fontFamily: font, display: "flex", flexDirection: "column" }}>
      <Topbar />
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar activeItem={activeNav} onNavigate={setActiveNav} />
        <main style={{ flex: 1, padding: "28px 32px", overflowY: "auto" }}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
};
export default DashboardLayout;