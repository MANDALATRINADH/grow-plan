import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Settings() {
  const { state, setTheme } = useApp();
  const [status, setStatus] = useState('');

  const exportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      appState: state,
      pyqPapers: JSON.parse(localStorage.getItem('railway_prep_pyq_papers_v1') || '{}'),
      planner: JSON.parse(localStorage.getItem('railway_prep_planner_v1') || '[]'),
      fitness: JSON.parse(localStorage.getItem('railway_prep_fitness_v1') || '[]')
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `railway-prep-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus('Exported full backup JSON.');
  };

  const clearAll = () => {
    if (!window.confirm('Clear all saved localStorage data (notes, tests, syllabus, imported PYQs, fitness)?')) return;
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div>
      <div className="page-header">
        <h1>Settings & Backup</h1>
        <p>Manage theme, export imported PYQ slots + progress, or reset local storage.</p>
      </div>
      {status && <div className="notice">{status}</div>}
      <div className="grid grid-2">
        <div className="card">
          <h3>Appearance</h3>
          <div className="row">
            <button className={`btn btn-sm ${state.theme === 'light' ? 'btn-primary' : ''}`} onClick={() => setTheme('light')}>Light</button>
            <button className={`btn btn-sm ${state.theme === 'dark' ? 'btn-primary' : ''}`} onClick={() => setTheme('dark')}>Dark</button>
          </div>
        </div>
        <div className="card">
          <h3>Data Portability</h3>
          <p className="stat-label">Browser localStorage is not included in robocopy backups.</p>
          <div className="row">
            <button className="btn btn-primary btn-sm" onClick={exportBackup}>Export JSON Backup</button>
            <button className="btn btn-danger btn-sm" onClick={clearAll}>Reset All Data</button>
          </div>
        </div>
      </div>
    </div>
  );
}