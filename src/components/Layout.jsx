import { NavLink, Outlet } from 'react-router-dom'
import {
  CarFront,
  LayoutDashboard,
  PlusCircle,
  ParkingSquare,
  Bell,
  CircleHelp
} from 'lucide-react'

export default function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><ParkingSquare size={23} /></div>
          <div>
            <strong>park<span>control</span></strong>
            <small>GESTÃO INTELIGENTE</small>
          </div>
        </div>

        <div className="side-label">MENU PRINCIPAL</div>
        <nav className="side-nav">
          <NavLink to="/" end><LayoutDashboard size={18} /> Listar vagas</NavLink>
          <NavLink to="/cadastro"><PlusCircle size={18} /> Nova reserva</NavLink>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-icon"><CircleHelp size={18} /></div>
          <div>
            <b>Precisa de ajuda?</b>
            <small>Consulte as informações do sistema.</small>
          </div>
        </div>

        <div className="version">PARKCONTROL <span>v1.0.0</span></div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="mobile-brand"><CarFront size={21} /> ParkControl</div>
          <div className="topbar-right">
            <span className="system-status"><i /> Sistema operacional</span>
            <button className="icon-button" aria-label="Notificações"><Bell size={18} /></button>
            <div className="avatar">PC</div>
          </div>
        </header>

        <div className="page-content"><Outlet /></div>
        <footer>© {new Date().getFullYear()} ParkControl · Sistema de controle de estacionamento</footer>
      </main>
    </div>
  )
}
