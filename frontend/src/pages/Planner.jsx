import React, { useEffect, useState } from 'react';

const PLAN_KEY = 'railway_prep_planner_v1';

export default function Planner() {
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(PLAN_KEY) || '[]'); } catch { return []; }
  });
  const [text, setText] = useState('');
  const [slot, setSlot] = useState('Morning');

  useEffect(() => { localStorage.setItem(PLAN_KEY, JSON.stringify(tasks)); }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks((p) => [{ id: Date.now(), text: text.trim(), slot, done: false }, ...p]);
    setText('');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Daily Planner</h1>
        <p>Plan daily NTPC & Group D study blocks.</p>
      </div>
      <div className="card" style={{ marginBottom: 16 }}>
        <form onSubmit={addTask} className="row">
          <select className="select" style={{ maxWidth: 150 }} value={slot} onChange={(e) => setSlot(e.target.value)}>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
            <option>Night</option>
          </select>
          <input className="input" style={{ flex: 1, minWidth: 200 }} placeholder="Add study task (e.g., 30 Maths PYQs)" value={text} onChange={(e) => setText(e.target.value)} />
          <button type="submit" className="btn btn-primary">Add Task</button>
        </form>
      </div>
      <div className="card">
        {tasks.length === 0 ? (
          <p className="stat-label">No tasks yet. Add your first study block above.</p>
        ) : tasks.map((t) => (
          <div key={t.id} className="list-item">
            <label className="row" style={{ cursor: 'pointer', flex: 1 }}>
              <input type="checkbox" checked={t.done} onChange={() => setTasks((p) => p.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))} />
              <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>
            </label>
            <div className="row">
              <span className="badge primary">{t.slot}</span>
              <button className="btn btn-sm" onClick={() => setTasks((p) => p.filter((x) => x.id !== t.id))}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}