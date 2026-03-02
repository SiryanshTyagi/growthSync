import React from "react";
import { C } from "../theme/theme.js";
import StatsCards from "../components/home-widgets/StatsCards.jsx";
import QuickActions from "../components/home-widgets/QuickActions.jsx";
import RecentProjects from "../components/home-widgets/RecentProjects.jsx";

const Home = ({ name }) => (
  <div style={{ animation: "fadeIn 0.4s ease-out" }}>
    <div style={{ marginBottom: 24 }}>
      <h1 style={{ color: C.textPrimary, fontSize: 24, fontWeight: 800, margin: 0 }}>
        Welcome back, {name || "Creator"} 🖐️
      </h1>
      <p style={{ color: C.textSecondary, fontSize: 13.5, marginTop: 6 }}>
        Here's an overview of your creator performance.
      </p>
    </div>
    <StatsCards />
    <QuickActions />
    <RecentProjects />
  </div>
);
export default Home;