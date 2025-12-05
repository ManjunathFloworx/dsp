import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/fleet/Layout';
import FleetOverview from './pages/fleet/FleetOverview';
import Maintenance from './pages/fleet/Maintenance';
import Inspections from './pages/fleet/Inspections';
import Utilization from './pages/fleet/Utilization';
import Alerts from './pages/fleet/Alerts';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<FleetOverview />} />
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/inspections" element={<Inspections />} />
          <Route path="/utilization" element={<Utilization />} />
          <Route path="/alerts" element={<Alerts />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
