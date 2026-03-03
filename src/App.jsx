import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './pages/DashboardLayout.jsx';
import { Toaster } from "react-hot-toast";
import './App.css';

function App() {
  return (
    <>
      {/* ✅ Toast should be here */}
      <Toaster position="top-right" />

      <Routes>
        <Route path="/" element={<DashboardLayout />} />
      </Routes>
    </>
  );
}
export default App;