import React, { useState } from 'react';
import { CONCEPT_NOTES_CATALOG } from '../data/content';
import { useApp } from '../context/AppContext';

export default function Notes() {
  const { state, addNote, togglePinNote, deleteNote, toggleRevisionTopic } = useApp();
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [form, setForm] = useState({ subject: 'Mathematics', title: '', content: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    addNote({ ...form, source: 'Personal Note', pinned: false });
    setForm({ subject: 'Mathematics', title: '', content: '' });
  };

  const concepts = CONCEPT_NOTES_CATALOG[selectedSubject] || [];

  return (
    <div>
      <div className="page-header">
        <h1>Notes & Revision</h1>
        <p>Concepts, subtopics, formulas, revision checkboxes, and personal notes.</p>
      </div>
      <div className="tabs">
        {Object.keys(CONCEPT_NOTES_CATALOG).map((subj) => (
          <button key={subj} className={`tab ${selectedSubject === subj ? 'active' : ''}`} onClick={() => setSelectedSubject(subj)}>
            {subj}
          </button>
        ))}
      </div>
      <div className="grid grid-2" style={{ marginBottom: 20 }}>
        {concepts.map((item) => (
          <div key={item.concept} className="card">
            <h3>{item.concept}</h3>
            <p className="stat-label">{item.summary}</p>
            {item.topics.map((topic) => {
              const key = `note-${selectedSubject}-${item.concept}-${topic}`;
              const marked = !!state.revisionTopics[key];
              return (
                <div key={topic} className="list-item">
                  <label className="row" style={{ cursor: 'pointer', flex: 1 }}>
                    <input type="checkbox" checked={marked} onChange={() => toggleRevisionTopic(key)} />
                    <span>{topic}</span>
                  </label>
                  <span className={`badge ${marked ? 'warning' : ''}`}>{marked ? 'Revise' : 'Pending'}</span>
                </div>
              );
            })}
            <span className="badge success">Key Rule: {item.formula}</span>
          </div>
        ))}
      </div>
      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Add Personal Note</h3>
        <form onSubmit={handleAdd} className="grid">
          <div className="row">
            <select className="select" style={{ maxWidth: 240 }} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
              {Object.keys(CONCEPT_NOTES_CATALOG).map((s) => <option key={s}>{s}</option>)}
            </select>
            <input className="input" placeholder="Note Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <textarea className="textarea" placeholder="Write formulas or facts..." required value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
          <button type="submit" className="btn btn-primary">Save Note</button>
        </form>
      </div>
      <div className="grid grid-2">
        {state.notes.map((n) => (
          <div key={n.id} className="card">
            <h3>{n.title}</h3>
            <p>{n.content}</p>
            <div className="row">
              <button className="btn btn-sm" onClick={() => togglePinNote(n.id)}>{n.pinned ? '★ Pinned' : '☆ Pin'}</button>
              <button className="btn btn-sm" onClick={() => deleteNote(n.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}