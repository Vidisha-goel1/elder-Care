import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Residents from './pages/Residents';
import Medicines from './pages/Medicines';
import Health from './pages/Health';
import { Volunteers, Activities } from './pages/VolunteersActivities';
import Emergency from './pages/Emergency';
import Donations from './pages/Donations';
import VisitorLog from './pages/VisitorLog';
import DeliveryProducts from './pages/DeliveryProducts';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="residents" element={<Residents />} />
          <Route path="medicines" element={<Medicines />} />
          <Route path="health" element={<Health />} />
          <Route path="volunteers" element={<Volunteers />} />
          <Route path="activities" element={<Activities />} />
          <Route path="emergency" element={<Emergency />} />
          <Route path="donations" element={<Donations />} />
          <Route path="visitors" element={<VisitorLog />} />
          <Route path="products" element={<DeliveryProducts />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
