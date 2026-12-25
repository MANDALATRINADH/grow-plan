import React from 'react';
import { useApp } from '../context/AppContext';

export default function Analysis() {
  const { state } = useApp();
  const latest = state.testResults[0];

  if (!latest) {
    return (
      <div>
        <div className="page-header">
          <h1>Performance Analysis</h1>
          <p>Submit a mock test to view your accuracy, subject-wise charts, and weak topics.</p>
        </div>
        <div className="card">
          <p style={{ color: 'var(--muted)' }}>No test results saved yet.</p>
        </div>
      </div>
    );
  }

  const weakSubjects = Object.entries(latest.bySubject)
    .filter(([, s]) => s.correct / s.total < 0.5)
    .map(([name]) => name);

  return (
    <div>
      <div className="page-header">
        <h1>Performance Analysis</h1>
        <p>Latest Test: RRB {latest.exam} • {latest.date}</p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 16 }}>
        <div className="card"><div className="stat-label">Total Questions</div><div className="stat-value">{latest.total}</div></div>
        <div className="card"><div className="stat-label">Correct</div><div className="stat-value" style={{ color: 'var(--success)' }}>{latest.correct}</div></div>
        <div className="card"><div className="stat-label">Wrong</div><div className="stat-value" style={{ color: 'var(--danger)' }}>{latest.wrong}</div></div>
        <div className="card"><div className="stat-label">Accuracy</div><div className="stat-value">{latest.accuracy}%</div></div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3>Subject-wise Performance</h3>
          {Object.entries(latest.bySubject).map(([subject, stats]) => {
            const pct = Math.round((stats.correct / stats.total) * 100);
            return (
              <div key={subject} className="bar-chart-row">
                <div className="between">
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{subject}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                    {stats.correct}/{stats.total} ({pct}%)
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${pct >= 70 ? 'success' : pct >= 40 ? 'warning' : 'danger'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <h3>Summary & Weak Topics</h3>
          <p><strong>Unattempted:</strong> {latest.unattempted}</p>
          <p><strong>Time Taken:</strong> {Math.floor(latest.timeTakenSec / 60)}m {latest.timeTakenSec % 60}s</p>
          <p><strong>Weak Subjects (&lt;50%):</strong></p>
          {weakSubjects.length === 0 ? (
            <span className="badge success">Great balance across all sections!</span>
          ) : (
            <div className="row">
              {weakSubjects.map((s) => (
                <span key={s} className="badge danger">{s}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
