import React, { useState } from 'react';
import { SYLLABUS_CATALOG } from '../data/content';
import { useApp } from '../context/AppContext';

export default function Syllabus() {
  const { state, toggleRevisionTopic } = useApp();
  const subjects = Object.keys(SYLLABUS_CATALOG);
  const [subject, setSubject] = useState(subjects[0]);
  const [filter, setFilter] = useState('All');

  const items = (SYLLABUS_CATALOG[subject] || []).filter((x) => filter === 'All' || x.priority === filter);
  const allSubjectItems = SYLLABUS_CATALOG[subject] || [];
  const doneCount = allSubjectItems.filter((x) => state.revisionTopics[`syl-${subject}-${x.topic}`]).length;
  const pct = allSubjectItems.length ? Math.round((doneCount / allSubjectItems.length) * 100) : 0;

  return (
    <div>
      <div className="page-header">
        <h1>Syllabus & Formula Matrix</h1>
        <p>Track NTPC & Group D topics with core exam formulas and priority filters.</p>
      </div>

      <div className="tabs">
        {subjects.map((s) => (
          <button key={s} className={`tab ${subject === s ? 'active' : ''}`} onClick={() => setSubject(s)}>{s}</button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="between">
          <div>
            <strong>{subject} Completion</strong>
            <div className="stat-label">{doneCount} of {allSubjectItems.length} topics checked ({pct}%)</div>
          </div>
          <div className="row">
            {['All', 'High', 'Medium'].map((p) => (
              <button key={p} className={`btn btn-sm ${filter === p ? 'btn-primary' : ''}`} onClick={() => setFilter(p)}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid">
        {items.map((item) => {
          const key = `syl-${subject}-${item.topic}`;
          const done = !!state.revisionTopics[key];
          return (
            <div key={item.topic} className="card">
              <div className="between" style={{ marginBottom: 8 }}>
                <label className="row" style={{ cursor: 'pointer', flex: 1 }}>
                  <input type="checkbox" checked={done} onChange={() => toggleRevisionTopic(key)} />
                  <strong style={{ textDecoration: done ? 'line-through' : 'none' }}>{item.topic}</strong>
                </label>
                <span className={`badge ${item.priority === 'High' ? 'danger' : 'primary'}`}>{item.priority}</span>
              </div>
              <div className="notice" style={{ marginBottom: 0 }}>
                <strong>Formula / Rule:</strong> {item.formula}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}