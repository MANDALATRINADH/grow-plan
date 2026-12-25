import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const NAV = [
  { to: '/dashboard', label: 'Dashboard', short: 'Home' },
  { to: '/syllabus', label: 'Syllabus', short: 'Syllabus' },
  { to: '/planner', label: 'Planner', short: 'Plan' },
  { to: '/pyqs', label: 'PYQ Guide', short: 'PYQs' },
  { to: '/mock-tests', label: 'Mock Tests', short: 'Mocks' },
  { to: '/analysis', label: 'Analysis', short: 'Stats' },
  { to: '/notes', label: 'Notes & Revision', short: 'Notes' },
  { to: '/science', label: 'Science', short: 'Sci' },
  { to: '/fitness', label: 'Fitness', short: 'PET' },
  { to: '/settings', label: 'Settings', short: 'Set' }
];

const MOBILE_NAV = NAV.filter((n) => ['/dashboard', '/mock-tests', '/syllabus', '/notes', '/analysis'].includes(n.to));

export default function Layout({ children }) {
  const { state, setTheme } = useApp();
  const [open, setOpen] = useState(false);

  const renderLinks = () => (
    <div className="nav-list">
      {NAV.map((item) => (
        <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setOpen(false)}>
          {item.label}
        </NavLink>
      ))}
    </div>
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1 className="brand">Railway Prep</h1>
        <p className="brand-sub">NTPC & Group D • PYQ-Only</p>
        {renderLinks()}
        <button className="btn btn-sm" style={{ marginTop: 18, width: '100%' }} onClick={() => setTheme(state.theme === 'dark' ? 'light' : 'dark')}>
          Theme: {state.theme === 'dark' ? 'Dark' : 'Light'}
        </button>
      </aside>

      <header className="mobile-header">
        <button className="btn btn-sm" onClick={() => setOpen(true)}>☰</button>
        <strong>Railway Prep</strong>
        <button className="btn btn-sm" onClick={() => setTheme(state.theme === 'dark' ? 'light' : 'dark')}>
          {state.theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>

      {open && (
        <>
          <div className="drawer-backdrop" onClick={() => setOpen(false)} />
          <div className="drawer">
            <h2 className="brand">Railway Prep</h2>
            {renderLinks()}
          </div>
        </>
      )}

      <main className="main-content">{children}</main>

      <nav className="mobile-nav">
        {MOBILE_NAV.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
            {item.short}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}