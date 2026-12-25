import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_NOTES } from '../data/content';

const STORAGE_KEY = 'railway_prep_state_v1';
const defaultState = {
  theme: 'light',
  revisionTopics: {},
  testResults: [],
  notes: INITIAL_NOTES
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : defaultState;
  } catch {
    return defaultState;
  }
};

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state]);

  const toggleRevisionTopic = (topicId) =>
    setState((p) => ({ ...p, revisionTopics: { ...p.revisionTopics, [topicId]: !p.revisionTopics[topicId] } }));

  const addTestResult = (result) =>
    setState((p) => ({ ...p, testResults: [result, ...p.testResults] }));

  const addNote = (note) =>
    setState((p) => ({ ...p, notes: [{ ...note, id: `n-${Date.now()}` }, ...p.notes] }));

  const togglePinNote = (id) =>
    setState((p) => ({ ...p, notes: p.notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)) }));

  const deleteNote = (id) =>
    setState((p) => ({ ...p, notes: p.notes.filter((n) => n.id !== id) }));

  const setTheme = (theme) => setState((p) => ({ ...p, theme }));

  return (
    <AppContext.Provider value={{ state, toggleRevisionTopic, addTestResult, addNote, togglePinNote, deleteNote, setTheme }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);