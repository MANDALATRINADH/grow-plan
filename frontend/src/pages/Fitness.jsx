import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Fitness() {
  const { state, addFitnessLog, today } = useApp();
  const [type, setType] = useState('Running');
  const [distanceKm, setDistanceKm] = useState('1.0');
  const [durationMin, setDurationMin] = useState('15');

  const handleLog = (e) => {
    e.preventDefault();
    addFitnessLog({
      date: today,
      type,
      distanceKm: parseFloat(distanceKm) || 0,
      durationMin: parseInt(durationMin, 10) || 0
    });
  };

  const totalKm = state.fitnessLogs.reduce((sum, l) => sum + l.distanceKm, 0).toFixed(1);
  const totalMin = state.fitnessLogs.reduce((sum, l) => sum + l.durationMin, 0);

  return (
    <div>
      <div className="page-header">
        <h1>Group D PET Fitness Tracker</h1>
        <p>Log daily walking, running, and exercise sessions to stay consistent.</p>
      </div>

      <div className="notice">
        <strong>Official Notification Check:</strong> Physical Efficiency Test (PET) standards may change by recruitment cycle. Always verify final requirements against the applicable official RRB notification.
      </div>

      <div className="grid grid-3" style={{ marginBottom: 16 }}>
        <div className="card"><div className="stat-label">Logged Sessions</div><div className="stat-value">{state.fitnessLogs.length}</div></div>
        <div className="card"><div className="stat-label">Total Distance</div><div className="stat-value">{totalKm} km</div></div>
        <div className="card"><div className="stat-label">Total Time</div><div className="stat-value">{totalMin} min</div></div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Log Activity</h3>
        <form onSubmit={handleLog} className="row">
          <select className="select" style={{ maxWidth: 160 }} value={type} onChange={(e) => setType(e.target.value)}>
            <option>Running</option>
            <option>Walking</option>
            <option>Strength / Stretching</option>
          </select>
          <input className="input" style={{ maxWidth: 140 }} type="number" step="0.1" placeholder="Distance (km)" value={distanceKm} onChange={(e) => setDistanceKm(e.target.value)} />
          <input className="input" style={{ maxWidth: 140 }} type="number" placeholder="Minutes" value={durationMin} onChange={(e) => setDurationMin(e.target.value)} />
          <button type="submit" className="btn btn-primary">Add Entry</button>
        </form>
      </div>

      <div className="card">
        <h3>Weekly Activity Summary</h3>
        {state.fitnessLogs.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>No workouts logged yet. Start by adding today's walk or run above.</p>
        ) : (
          state.fitnessLogs.map((log) => (
            <div key={log.id} className="list-item">
              <span><strong>{log.type}</strong> • {log.date}</span>
              <span className="badge success">{log.distanceKm} km • {log.durationMin} min</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
