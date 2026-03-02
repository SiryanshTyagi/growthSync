import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './pages/DashboardLayout.jsx';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />} />
    </Routes>
  );
}
export default App;