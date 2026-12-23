import { projectHref, asset, offline } from './routes.js';
import React from 'react';
import { profile } from './profile.js';

export function Icon({ name }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'linkedin') return <svg {...common}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
  if (name === 'github') return <svg {...common}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.5 5.5 0 0 0 19.3 4 5.1 5.1 0 0 0 19.1.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 0 3.9.5 3.9.5A5.1 5.1 0 0 0 3.7 4a5.5 5.5 0 0 0-1.5 3.8c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4"/><path d="M8 19c-3 .9-3-1.5-4-2"/></svg>;
  if (name === 'mail') return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
  if (name === 'resume') return <svg {...common}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>;
  if (name === 'arrow') return <svg {...common}><path d="M12 5v14M19 12l-7 7-7-7"/></svg>;
  if (name === 'upRight') return <svg {...common}><path d="M7 17 17 7M7 7h10v10"/></svg>;
  if (name === 'back') return <svg {...common}><path d="m15 18-6-6 6-6"/></svg>;
  return null;
}

export function SocialLinks({ compact = false }) {
  const links = [
    ['resume', 'Resume', asset(profile.resume)],
    ['github', 'GitHub', profile.github],
    ['linkedin', 'LinkedIn', profile.linkedin],
    ['mail', 'Email', `mailto:${profile.email}`]
  ];
  return (
    <div className={`social-links ${compact ? 'compact' : ''}`}>
      {links.map(([icon, label, href]) => (
        <a key={label} href={href} target={href.startsWith('http') || href.endsWith('.pdf') ? '_blank' : undefined} rel="noreferrer" aria-label={label} title={label}>
          <Icon name={icon} />
          {!compact && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}

export function ProjectLink({ project, className, children }) {
  function open(event) {
    if (offline || event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.pushState({}, '', projectHref(project));
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => document.querySelector('.detail h1')?.focus({ preventScroll: true }));
  }
  return <a href={projectHref(project)} onClick={open} className={className}>{children}</a>;
}
