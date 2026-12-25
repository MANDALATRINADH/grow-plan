import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Syllabus from './pages/Syllabus';
import Planner from './pages/Planner';
import Pyqs from './pages/Pyqs';
import MockTests from './pages/MockTests';
import Notes from './pages/Notes';
import Science from './pages/Science';
import Fitness from './pages/Fitness';
import Settings from './pages/Settings';
import { useApp } from './context/AppContext';

function Analysis() {
  const { state } = useApp();
  return (
    <div>
      <div className="page-header">
        <h1>Analysis</h1>
        <p>Saved PYQ mock test attempts from localStorage.</p>
      </div>
      {state.testResults.length === 0 ? (
        <div className="card">No mock test results yet. Import a PYQ JSON in Mock Tests and submit.</div>
      ) : (
        <div className="grid grid-2">
          {state.testResults.map((r) => (
            <div key={r.id} className="card">
              <h3>{r.exam}</h3>
              <p className="stat-value">{r.correct}/{r.total}</p>
              <p className="stat-label">Accuracy: {r.accuracy}% • {r.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <Layout>
      <div key={pathname} style={{ animation: 'pageEnter 300ms cubic-bezier(0.22, 1, 0.36, 1) both' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/syllabus" element={<Syllabus />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/pyqs" element={<Pyqs />} />
          <Route path="/mock-tests" element={<MockTests />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/science" element={<Science />} />
          <Route path="/fitness" element={<Fitness />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </Layout>
  );
}