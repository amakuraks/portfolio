import { useEffect, useRef, useState } from 'react';
import { person, projectsFor, roles, skills } from './data.js';
import Icon from './Icon.jsx';
import ListView from './ListView.jsx';
import { About, Experience, Project, Skills } from './sections.jsx';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const WIDE = '(min-width: 901px)'; // keep in step with the 900px breakpoint in styles.css

function useWide() {
  const [wide, setWide] = useState(() => matchMedia(WIDE).matches);
  useEffect(() => {
    const m = matchMedia(WIDE);
    const on = () => setWide(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return wide;
}

// render(entered): entered is true once the user moved into the panel (Enter or click).
function buildColumns(role) {
  return [
    {
      label: 'Profile',
      icon: 'user',
      items: [
        { id: 'about', label: 'About', sub: roles[role].headline, icon: 'user', render: () => <About role={role} /> },
      ],
    },
    {
      label: 'Resume',
      icon: 'doc',
      items: [
        { id: 'work', label: 'Work Experience', sub: '3 roles · since 2018', icon: 'briefcase', render: () => <Experience role={role} /> },
        { id: 'skills', label: 'Technical Skills', sub: `${skills[role].length} categories`, icon: 'layers', render: () => <Skills role={role} /> },
      ],
    },
    {
      label: 'Selected Projects',
      icon: 'folder',
      items: projectsFor(role).map((p) => ({
        id: p.slug,
        label: p.short,
        title: p.name,
        sub: p.tech.join(' · '),
        icon: p.roles ? 'server' : 'box',
        shots: p.shots.length,
        render: (entered) => <Project project={p} role={role} keys={entered} />,
      })),
    },
  ];
}

export default function Cv({ role }) {
  const [columns] = useState(() => buildColumns(role));
  const wide = useWide();
  const [list, setList] = useState(false);
  const [col, setCol] = useState(0);
  const [rows, setRows] = useState(() => columns.map(() => 0));
  const [open, setOpen] = useState(false); // entered: focus is inside the panel
  const panelRef = useRef(null);
  const xmbRef = useRef(null);

  const row = rows[col];
  const item = columns[col].items[row];
  const showPanel = open || wide; // desktop previews the selected item; phones open it on tap

  const activate = (c, r) => {
    setCol(c);
    setRows((rs) => rs.with(c, r));
    setOpen(true);
  };

  useEffect(() => {
    if (list) return;
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const k = e.key;
      if (open) {
        // inside the panel: up/down scroll it, left/right belong to the screenshot gallery
        if (k === 'Escape' || k === 'Backspace') {
          e.preventDefault();
          setOpen(false);
        }
        return;
      }
      if (k === 'ArrowLeft' || k === 'ArrowRight') {
        e.preventDefault();
        setCol((c) => clamp(c + (k === 'ArrowRight' ? 1 : -1), 0, columns.length - 1));
      } else if (k === 'ArrowUp' || k === 'ArrowDown') {
        e.preventDefault();
        setRows((rs) => rs.with(col, clamp(rs[col] + (k === 'ArrowDown' ? 1 : -1), 0, columns[col].items.length - 1)));
      } else if (k === 'Enter' && !e.target.closest('button, a')) {
        // focused buttons/links already fire click on Enter
        activate(col, rows[col]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Keep keyboard focus on what is selected.
  useEffect(() => {
    if (list) return;
    if (open) panelRef.current?.focus({ preventScroll: true });
    else if (xmbRef.current?.contains(document.activeElement) || document.activeElement === document.body) {
      xmbRef.current?.querySelector('.item.sel')?.focus({ preventScroll: true });
    }
  }, [col, row, open, list]);

  return (
    <>
      <header className="topbar">
        <div className="who">
          <strong>{person.name}</strong>
          <span>{roles[role].headline}</span>
        </div>
        <button type="button" className="toggle" aria-pressed={list} onClick={() => { setList(!list); setOpen(false); }}>
          {list ? 'Menu view' : 'List view'}
        </button>
      </header>

      {!list && (
        <main ref={xmbRef} className={open ? 'xmb open' : 'xmb'} aria-label="CV menu">
          <h1 className="sr-only">{person.name}</h1>
          <nav className="cats" aria-label="Sections">
            {columns.map((c, ci) => (
              <button
                key={c.label}
                type="button"
                className={ci === col ? 'cat sel' : 'cat'}
                style={{ '--c': ci - col }}
                aria-current={ci === col}
                onClick={() => { setCol(ci); setOpen(false); }}
              >
                <Icon name={c.icon} size={44} />
                <span className="cat-label">{c.label}</span>
              </button>
            ))}
          </nav>

          {columns.map((c, ci) => (
            <ul key={c.label} className="items" inert={ci !== col} aria-label={c.label}>
              {c.items.map((it, i) => {
                const d = i - rows[ci];
                const y = d >= 0 ? `calc(var(--bar-top) + var(--cat-h) + ${d} * var(--h))` : `calc(var(--bar-top) - var(--gap) + ${d} * var(--h))`;
                const cls = ['item', ci === col && i === row && 'sel', d < 0 && 'above'].filter(Boolean).join(' ');
                return (
                  <li key={it.id} style={{ '--y': y }} className="item-wrap">
                    <button type="button" className={cls} onClick={() => activate(ci, i)} onFocus={() => setRows((rs) => rs.with(ci, i))}>
                      <span className="item-icon"><Icon name={it.icon} size={28} /></span>
                      <span className="item-text">
                        <span className="label">{it.label}</span>
                        <span className="sub">{it.sub}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ))}

          {showPanel && (
            <section key={item.id} ref={panelRef} className={open ? 'panel entered' : 'panel'} tabIndex={-1} aria-labelledby="panel-title">
              <div className="panel-head">
                {open && <button type="button" className="back" onClick={() => setOpen(false)}>‹ Back</button>}
                <h2 id="panel-title">{item.title ?? item.label}</h2>
              </div>
              {item.render(open)}
            </section>
          )}

          <p className="hints" aria-hidden="true">
            {open ? (
              <>
                {item.shots > 1 && <span><kbd>←</kbd><kbd>→</kbd> Screenshot</span>}
                <span><kbd>↑</kbd><kbd>↓</kbd> Scroll</span>
                <span><kbd>Esc</kbd> Back</span>
              </>
            ) : (
              <>
                <span><kbd>←</kbd><kbd>→</kbd> Section</span>
                <span><kbd>↑</kbd><kbd>↓</kbd> Item</span>
                <span><kbd>Enter</kbd> Focus panel</span>
              </>
            )}
          </p>
        </main>
      )}

      <ListView role={role} hidden={!list} />
    </>
  );
}
