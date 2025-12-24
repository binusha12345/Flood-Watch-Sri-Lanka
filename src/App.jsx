import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import FloodMap from './pages/FloodMap';
import ReportFlood from './pages/ReportFlood';
import SafeRoutes from './pages/SafeRoutes';
import Resources from './pages/Resources';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="map" element={<FloodMap />} />
        <Route path="report" element={<ReportFlood />} />
        <Route path="routes" element={<SafeRoutes />} />
        <Route path="resources" element={<Resources />} />
      </Route>
    </Routes>
  );
}

export default App
