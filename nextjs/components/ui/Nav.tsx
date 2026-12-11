'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

type MotionWindow = Window & { motionKit?: { wheel?: { start?: () => void; stop?: () => void } } };

const LINKS = [
  ['#kit', 'Kit room'],
  ['#packs', 'Ready packs'],
  ['#how', 'How hire works'],
  ['#care', 'Care'],
  ['#visit', 'Visit'],
] as const;

/** The top bar: hides on scroll down, and on small screens a button opens a full-screen menu. */
export default function Nav() {
  const panelRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  const [open, setOpenState] = useState(false);
  const [hidden, setHidden] = useState(false);

  const setOpen = (value: boolean) => {
    openRef.current = value;
    flushSync(() => setOpenState(value));
    const wheel = (window as MotionWindow).motionKit?.wheel;
    if (value) { wheel?.stop?.(); panelRef.current?.querySelector('a')?.focus(); }
    else wheel?.start?.();
  };

  useEffect(() => {
    let lastY = window.scrollY;
    let travel = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (openRef.current) return;
      if (y < 80) { setHidden(false); travel = 0; return; }
      if (delta > 0) { travel = Math.max(0, travel) + delta; if (travel > 24) setHidden(true); }
      else if (delta < 0) { travel = 0; setHidden(false); }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && openRef.current) {
        openRef.current = false;
        setOpenState(false);
        (window as MotionWindow).motionKit?.wheel?.start?.();
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const className = ['nav', open ? 'is-open' : '', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');
  return (
    <header id="navigation" className={className} data-8b-section="navigation" onFocus={() => setHidden(false)}>
      <a className="nav-logo" href="#opening">Kitfell</a>
      {" "}
      <nav ref={panelRef} id="nav-links" className="nav-links" aria-label="Main" onClick={event => {
        if ((event.target as Element).closest('a') && openRef.current) setOpen(false);
      }}>
        <ul>
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <a className="m-link-2" href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-end">
        <a className="m-btn nav-cta" href="#visit">
          <span className="m-btn__label">Book kit</span>
          <span className="m-btn__disc" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
        {" "}
        <button ref={toggleRef} className="m-round nav-menu" type="button" aria-expanded={open ? 'true' : 'false'} aria-controls="nav-links" aria-label={open ? 'Close menu' : 'Open menu'} data-label-open="Open menu" data-label-close="Close menu" onClick={() => setOpen(!openRef.current)}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
            <path d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
