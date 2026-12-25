import React, { useState } from 'react';
import { SCIENCE_NOTES } from '../data/content';

export default function Science() {
  const subjects = Object.keys(SCIENCE_NOTES || {});
  const [active, setActive] = useState(subjects[0] || 'Physics');
  const groups = (SCIENCE_NOTES && SCIENCE_NOTES[active]) || [];

  return (
    <div>
      <div className="page-header">
        <h1>General Science</h1>
        <p>High-yield Physics, Chemistry, and Biology revision sheets for NTPC & Group D.</p>
      </div>
      <div className="tabs">
        {subjects.map((s) => (
          <button key={s} className={`tab ${active === s ? 'active' : ''}`} onClick={() => setActive(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="grid grid-2">
        {groups.map((g) => (
          <div key={g.title} className="card">
            <h3>{g.title}</h3>
            {g.items.map((item) => (
              <div key={item} className="list-item">{item}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}