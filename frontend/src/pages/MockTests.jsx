import React, { useEffect, useRef, useState } from 'react';
import { PYQ_MOCK_SLOTS } from '../data/content';
import { useApp } from '../context/AppContext';

const PAPERS_KEY = 'railway_prep_pyq_papers_v1';

export default function MockTests() {
  const { addTestResult } = useApp();
  const fileRef = useRef(null);
  const [examFilter, setExamFilter] = useState('All');
  const [papers, setPapers] = useState(() => {
    try { return JSON.parse(localStorage.getItem(PAPERS_KEY) || '{}'); } catch { return {}; }
  });
  const [uploadSlotId, setUploadSlotId] = useState(null);
  const [activeSlot, setActiveSlot] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [timeLeft, setTimeLeft] = useState(90 * 60);
  const [submitted, setSubmitted] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => { localStorage.setItem(PAPERS_KEY, JSON.stringify(papers)); }, [papers]);

  useEffect(() => {
    if (!activeSlot || submitted) return;
    const t = setInterval(() => setTimeLeft((s) => (s <= 1 ? 0 : s - 1)), 1000);
    return () => clearInterval(t);
  }, [activeSlot, submitted]);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !uploadSlotId) return;
    try {
      const parsed = JSON.parse(await file.text());
      const list = Array.isArray(parsed) ? parsed : parsed.questions;
      if (!Array.isArray(list) || !list.length) return setMsg('Invalid PYQ JSON.');
      const normalized = list.map((q, i) => ({
        id: q.id || `${uploadSlotId}-q${i + 1}`,
        subject: q.subject || 'General Awareness',
        question: String(q.question || ''),
        options: Array.isArray(q.options) ? q.options.map(String) : ['A', 'B', 'C', 'D'],
        correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
        explanation: String(q.explanation || '')
      }));
      setPapers((p) => ({
        ...p,
        [uploadSlotId]: {
          meta: { source: parsed.source || file.name, year: parsed.year || 'Verified', shift: parsed.shift || '' },
          questions: normalized
        }
      }));
      setMsg(`Imported ${normalized.length} PYQ items into ${uploadSlotId}.`);
    } catch {
      setMsg('Could not parse JSON file.');
    }
  };

  const startSlot = (slot) => {
    const item = papers[slot.id];
    if (!item?.questions?.length) return setMsg(`No verified PYQ paper imported for ${slot.code}.`);
    setActiveSlot(slot);
    setQuestions(item.questions);
    setIdx(0); setAnswers({}); setMarked({});
    setTimeLeft(slot.durationMinutes * 60);
    setSubmitted(false); setMsg('');
  };

  const submitTest = () => {
    let correct = 0, wrong = 0, unattempted = 0;
    questions.forEach((q, i) => {
      if (answers[i] === undefined) unattempted += 1;
      else if (answers[i] === q.correctIndex) correct += 1;
      else wrong += 1;
    });
    const attempted = correct + wrong;
    addTestResult({
      id: `res-${Date.now()}`,
      exam: `${activeSlot.exam} (${activeSlot.code})`,
      date: new Date().toLocaleString(),
      total: questions.length,
      correct, wrong, unattempted,
      accuracy: attempted ? Math.round((correct / attempted) * 100) : 0
    });
    setSubmitted(true);
  };

  if (!activeSlot) {
    const visible = PYQ_MOCK_SLOTS.filter((s) => examFilter === 'All' || s.exam === examFilter);
    return (
      <div>
        <div className="page-header">
          <h1>PYQ Mock Tests (24 Slots)</h1>
          <p>Strictly previous-year papers only. Import verified JSON papers into any slot.</p>
        </div>
        <div className="notice">PYQ-Only Policy: {Object.keys(papers).length} of 24 slots have imported papers.</div>
        {msg && <div className="card" style={{ marginBottom: 12 }}>{msg}</div>}
        <input ref={fileRef} type="file" accept=".json,application/json" style={{ display: 'none' }} onChange={onFile} />
        <div className="tabs">
          {['All', 'NTPC', 'Group D'].map((t) => (
            <button key={t} className={`tab ${examFilter === t ? 'active' : ''}`} onClick={() => setExamFilter(t)}>{t}</button>
          ))}
        </div>
        <div className="grid grid-3">
          {visible.map((slot) => {
            const ready = !!papers[slot.id]?.questions?.length;
            return (
              <div key={slot.id} className="card">
                <div className="between">
                  <span className="badge primary">{slot.code}</span>
                  <span className={`badge ${ready ? 'success' : 'warning'}`}>{ready ? `${papers[slot.id].questions.length} Qs Ready` : 'Needs PYQ JSON'}</span>
                </div>
                <h3>{slot.title}</h3>
                <p className="stat-label">Target: {slot.targetQuestions} Qs • {slot.durationMinutes} min</p>
                <div className="row">
                  <button className={`btn btn-sm ${ready ? 'btn-primary' : ''}`} disabled={!ready} onClick={() => startSlot(slot)}>Start Test</button>
                  <button className="btn btn-sm" onClick={() => { setUploadSlotId(slot.id); fileRef.current?.click(); }}>Import PYQ JSON</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div>
        <h2>Submitted: {activeSlot.code}</h2>
        <button className="btn btn-primary" style={{ marginBottom: 12 }} onClick={() => setActiveSlot(null)}>Back to 24 Slots</button>
        {questions.map((q, i) => (
          <div key={q.id} className="card" style={{ marginBottom: 8 }}>
            <p><strong>{i + 1}. {q.question}</strong></p>
            <p className="badge success">Answer: {q.options[q.correctIndex]}</p>
          </div>
        ))}
      </div>
    );
  }

  const q = questions[idx];
  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const ss = String(timeLeft % 60).padStart(2, '0');

  return (
    <div>
      <div className="between" style={{ marginBottom: 12 }}>
        <strong>{activeSlot.code} ({idx + 1}/{questions.length})</strong>
        <div className="row">
          <span className="badge warning">⏱️ {mm}:{ss}</span>
          <button className="btn btn-danger btn-sm" onClick={submitTest}>Submit Test</button>
        </div>
      </div>
      <div className="grid grid-2">
        <div className="card">
          <div className="between">
            <span className="badge primary">{q.subject}</span>
            <button className="btn btn-sm" onClick={() => setMarked((m) => ({ ...m, [idx]: !m[idx] }))}>{marked[idx] ? 'Unmark' : 'Mark Review'}</button>
          </div>
          <p><strong>{q.question}</strong></p>
          {q.options.map((opt, oIdx) => (
            <label key={oIdx} className="list-item" style={{ cursor: 'pointer' }}>
              <span className="row">
                <input type="radio" name={`q-${idx}`} checked={answers[idx] === oIdx} onChange={() => setAnswers((a) => ({ ...a, [idx]: oIdx }))} />
                <span>{opt}</span>
              </span>
            </label>
          ))}
          <div className="between">
            <button className="btn btn-sm" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>← Prev</button>
            <button className="btn btn-primary btn-sm" disabled={idx === questions.length - 1} onClick={() => setIdx((i) => i + 1)}>Next →</button>
          </div>
        </div>
        <div className="card">
          <h3>Palette</h3>
          <div className="palette">
            {questions.map((_, i) => (
              <button key={i} className={`palette-btn ${idx === i ? 'current' : ''} ${marked[i] ? 'review' : answers[i] !== undefined ? 'answered' : ''}`} onClick={() => setIdx(i)}>{i + 1}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}