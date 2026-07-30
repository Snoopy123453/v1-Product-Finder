import { Boxes, FileSearch, Gauge, PackageSearch, Settings } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

const nav = [
  ['Dashboard', '/', Gauge],
  ['Research', '/research', FileSearch],
  ['Products', '/products', PackageSearch],
  ['Projects', '/projects', Boxes],
  ['Settings', '/settings', Settings],
] as const

export function AppShell() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">PH</span><div><strong>Product Hunter</strong><small>Enterprise</small></div></div>
        <nav>{nav.map(([label, to, Icon]) => <NavLink key={to} to={to} end={to === '/'}><Icon size={18}/><span>{label}</span></NavLink>)}</nav>
        <div className="sidebar-footer">API-driven procurement intelligence</div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div><strong>Procurement Workspace</strong><span>Research, verify, approve, and buy</span></div><div className="status-pill">Enterprise foundation</div></header>
        <section className="workspace"><Outlet /></section>
      </main>
    </div>
  )
}
