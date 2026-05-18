import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import AlumniProfile from './pages/alumni/AlumniProfile';
import AlumniVerticals from './pages/alumni/AlumniVerticals';
import EVDetails from './pages/alumni/EVDetails';
import AlumniSubprogram from './pages/alumni/Subprogram';
import AlumniDashboard from './pages/alumni/AlumniDashboard';
import RequestorProfile from './pages/requestor/RequestorProfile';
import RequestorVerticals from './pages/requestor/RequestorVerticals';
import RequestorEVDetails from './pages/requestor/RequestorEVDetails';
import RequestorSubprogram from './pages/requestor/RequestorSubprogram';
import RequestorDashboard from './pages/requestor/RequestorDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: '12px',
              background: '#1e293b',
              color: '#f1f5f9',
              fontSize: '14px',
              fontWeight: '500',
            },
          }}
        />
        <Navbar />
        <Sidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Alumni flow */}
          <Route path="/alumni/profile" element={<AlumniProfile />} />
          <Route path="/alumni/verticals" element={<AlumniVerticals />} />
          <Route path="/alumni/ev/:evId" element={<EVDetails />} />
          <Route path="/alumni/ev/:evId/subprogram/:spId" element={<AlumniSubprogram />} />
          <Route path="/alumni/dashboard" element={<AlumniDashboard />} />
          {/* Requestor flow */}
          <Route path="/requestor/profile" element={<RequestorProfile />} />
          <Route path="/requestor/verticals" element={<RequestorVerticals />} />
          <Route path="/requestor/ev/:evId" element={<RequestorEVDetails />} />
          <Route path="/requestor/ev/:evId/subprogram/:spId" element={<RequestorSubprogram />} />
          <Route path="/requestor/dashboard" element={<RequestorDashboard />} />
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
