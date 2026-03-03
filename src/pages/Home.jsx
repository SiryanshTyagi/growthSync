import React, { useState, useEffect } from "react";
import axios from "axios";
import { C } from "../theme/theme.js";
import StatsCards from "../components/home-widgets/StatsCards.jsx";
import QuickActions from "../components/home-widgets/QuickActions.jsx";
import RecentProjects from "../components/home-widgets/RecentProjects.jsx";

const Home = () => {
  const [userName, setUserName] = useState("Creator");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token"); // LocalStorage se token nikalo
        if (!token) return;

        // Backend ko token bhej kar User ki details mango
        const response = await axios.get("/api/user/me", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        // Agar user ka naam mil gaya toh use state mein save kar do
        if (response.data && response.data.name) {
          setUserName(response.data.name);
        }
      } catch (error) {
        console.error("Failed to fetch user details:", error);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div style={{ animation: "fadeIn 0.4s ease-out" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ color: C.textPrimary, fontSize: 24, fontWeight: 800, margin: 0 }}>
          Welcome back, {userName} 🖐️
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
};

export default Home;



// import React from "react";
// import { C } from "../theme/theme.js";
// import StatsCards from "../components/home-widgets/StatsCards.jsx";
// import QuickActions from "../components/home-widgets/QuickActions.jsx";
// import RecentProjects from "../components/home-widgets/RecentProjects.jsx";

// const Home = ({ name }) => (
//   <div style={{ animation: "fadeIn 0.4s ease-out" }}>
//     <div style={{ marginBottom: 24 }}>
//       <h1 style={{ color: C.textPrimary, fontSize: 24, fontWeight: 800, margin: 0 }}>
//         Welcome back, {name || "Creator"} 🖐️
//       </h1>
//       <p style={{ color: C.textSecondary, fontSize: 13.5, marginTop: 6 }}>
//         Here's an overview of your creator performance.
//       </p>
//     </div>
//     <StatsCards />
//     <QuickActions />
//     <RecentProjects />
//   </div>
// );
// export default Home;