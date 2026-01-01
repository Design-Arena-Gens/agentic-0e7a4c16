'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo, useCallback } from 'react';

const navigation = [
  { href: '/', label: 'Dashboard', icon: '📊' },
  { href: '/calendar', label: 'Calendar', icon: '🗓️' },
  { href: '/templates', label: 'Templates', icon: '🧩' },
  { href: '/automation', label: 'Automation', icon: '⚙️' },
  { href: '/integrations', label: 'Integrations', icon: '🔗' },
  { href: '/analytics', label: 'Analytics', icon: '📈' },
];

const utility = [
  { href: '/brand-voice', label: 'Brand Voice', icon: '🗣️' },
  { href: '/ideas', label: 'Idea Bank', icon: '💡' },
];

export const AppShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const handleQuickCompose = useCallback(() => {
    const element = document.getElementById('post-composer');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      element.classList.add('highlight');
      setTimeout(() => element.classList.remove('highlight'), 1200);
    }
  }, []);

  const pageTitle = useMemo(() => {
    const active = [...navigation, ...utility].find((item) => item.href === pathname);
    return active?.label ?? 'Dashboard';
  }, [pathname]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar__brand">
          <span className="sidebar__brand-icon">🤖</span>
          <div className="sidebar__brand-text">
            <span className="sidebar__brand-title">Agentic Ops</span>
            <span className="sidebar__brand-subtitle">Social automation hub</span>
          </div>
        </div>
        <nav className="sidebar__nav">
          <p className="sidebar__section">Workspace</p>
          <ul>
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
                  >
                    <span aria-hidden>{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="sidebar__section">Content Ops</p>
          <ul>
            {utility.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
                  >
                    <span aria-hidden>{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
      <div className="main">
        <header className="topbar">
          <div>
            <h1>{pageTitle}</h1>
            <p className="topbar__subtitle">Plan, generate, and automate publishing across every channel.</p>
          </div>
          <div className="topbar__actions">
            <button className="btn btn--secondary">Playbooks</button>
            <button className="btn btn--primary" onClick={handleQuickCompose}>
              Quick Compose
            </button>
          </div>
        </header>
        <main className="content" role="main">
          {children}
        </main>
      </div>
    </div>
  );
};
