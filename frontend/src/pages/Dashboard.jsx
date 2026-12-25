import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { state } = useApp();
  const revisedCount = Object.values(state.revisionTopics || {}).filter(Boolean).length;
  const attempts = state.testResults || [];
  const avgAcc = attempts.length
    ? Math.round(attempts.reduce((s, r) => s + (r.accuracy || 0), 0) / attempts.length)
    : 0;

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>RRB NTPC & Group D preparation overview (localStorage synced).</p>
      </div>
      <div className="grid grid-4" style={{ marginBottom: 16 }}>
        <div className="card">
          <div className="stat-label">Mocks Attempted</div>
          <div className="stat-value">{attempts.length}</div>
        </div>
        <div className="card">
          <div className="stat-label">Avg Accuracy</div>
          <div className="stat-value">{avgAcc}%</div>
        </div>
        <div className="card">
          <div className="stat-label">Topics Revised</div>
          <div className="stat-value">{revisedCount}</div>
        </div>
        <div className="card">
          <div className="stat-label">Saved Notes</div>
          <div className="stat-value">{(state.notes || []).length}</div>
        </div>
      </div>
      <div className="grid grid-2">
        <div className="card">
          <h3>Quick Actions</h3>
          <div className="row">
            <Link to="/mock-tests" className="btn btn-primary btn-sm">Open PYQ Mocks</Link>
            <Link to="/syllabus" className="btn btn-sm">Track Syllabus</Link>
            <Link to="/planner" className="btn btn-sm">Daily Planner</Link>
            <Link to="/notes" className="btn btn-sm">Notes & Revision</Link>
          </div>
        </div>
        <div className="card">
          <h3>PYQ-Only Rule</h3>
          <p className="stat-label">
            All 24 mock test slots start empty and only accept verified previous-year JSON files you import from your device.
          </p>
        </div>
      </div>
    </div>
  );
}