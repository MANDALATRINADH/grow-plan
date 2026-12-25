import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { STUDY_RESOURCES } from '../data/resources';

const SAMPLE_PYQ_JSON = `{
  "source": "Official RRB Response Sheet",
  "year": "2025",
  "shift": "CBT-1 Shift 1",
  "questions": [
    {
      "id": "q1",
      "subject": "Mathematics",
      "question": "Paste verified question text from shift PDF",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Short key/calculation note"
    }
  ]
}`;

export default function Pyqs() {
  const [copied, setCopied] = useState(false);

  const downloadTemplate = () => {
    const blob = new Blob([SAMPLE_PYQ_JSON], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-laptop-pyq-template.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_PYQ_JSON);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>PYQ Bank & Import Guide</h1>
        <p>Strict PYQ-Only workflow: convert official shift PDFs + answer keys into JSON before importing.</p>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 16 }}>
        <div className="card">
          <h3>Import Checklist</h3>
          <div className="list-item">1. Download shift PDF + official answer key</div>
          <div className="list-item">2. Convert questions in 15-25 Q batches to JSON</div>
          <div className="list-item">3. Confirm 0-based correctIndex (0..3)</div>
          <div className="list-item">4. Upload into any slot in Mock Tests</div>
          <div className="row" style={{ marginTop: 10 }}>
            <button className="btn btn-primary btn-sm" onClick={downloadTemplate}>Download JSON Template</button>
            <button className="btn btn-sm" onClick={copyTemplate}>{copied ? 'Copied' : 'Copy Schema'}</button>
            <Link to="/mock-tests" className="btn btn-sm">Open 24 Slots</Link>
          </div>
        </div>
        <div className="card">
          <h3>Schema Reference</h3>
          <pre style={{ overflowX: 'auto', fontSize: '0.8rem', background: 'var(--surface-alt)', padding: 12, borderRadius: 10, margin: 0 }}>
            {SAMPLE_PYQ_JSON}
          </pre>
        </div>
      </div>
      <section className="card" style={{ marginTop: '1.5rem' }}>
        <h2>External PYQ & Syllabus Repositories</h2>
        <p>Verify answers against official RRB keys, convert to JSON in <code>pyq-imports/</code>, and run <code>npm run validate:pyq</code> before importing.</p>
        <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1rem' }}>
          {STUDY_RESOURCES.map((item) => (
            <div key={item.id} style={{ padding: '0.75rem', border: '1px solid var(--border, #334155)', borderRadius: '8px' }}>
              <div style={{ fontWeight: 600 }}>
                <a href={item.url} target="_blank" rel="noreferrer">{item.title}</a>
              </div>
              <div style={{ fontSize: '0.85rem', opacity: 0.8 }}>{item.category} — {item.note}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}