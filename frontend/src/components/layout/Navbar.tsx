
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Building2, Menu, X, LogOut, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Explore Issues', path: '/explore' },
    { name: 'City Map', path: '/map' },
    { name: 'Transparency', path: '/transparency' },
  ]

  const dashboardPath = user?.role === 'admin'
    ? '/admin/dashboard'
    : user?.role === 'staff'
      ? '/staff/dashboard'
      : '/citizen/dashboard'

  function handleLogout() {
    logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <header className="cb-header sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-[#142B4A] p-2.5 text-white">
            <Building2 size={24} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#142B4A]">CivicBridge</h1>
            <p className="text-[9px] tracking-wider text-slate-500">
              CONNECTING CITIZENS. IMPROVING CITIES.
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-7 xl:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold ${isActive ? 'text-teal-700' : 'text-slate-600 hover:text-teal-700'}`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-4 xl:flex">
          {user ? (
            <>
              <span className="text-sm text-slate-600">
                <strong>{user.name}</strong>
              </span>
              <Link to={dashboardPath} className="flex items-center gap-2 text-sm font-semibold text-teal-700">
                <LayoutDashboard size={17} /> Dashboard
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-red-600">
                <LogOut size={17} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-[#142B4A]">Login</Link>
              <Link to="/register" className="rounded-lg bg-[#142B4A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button className="cb-menu text-[#142B4A] xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-navigation" className="border-t border-slate-200 bg-white px-5 py-4 xl:hidden">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} onClick={() => setOpen(false)} className="block py-3 text-sm font-medium text-slate-700">
              {link.name}
            </NavLink>
          ))}
          {user ? (
            <>
              <Link to={dashboardPath} onClick={() => setOpen(false)} className="block py-3 font-semibold text-teal-700">Dashboard</Link>
              <button onClick={handleLogout} className="py-3 text-sm font-semibold text-red-600">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="block py-3 font-semibold text-teal-700">Login</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="block py-3 font-semibold text-teal-700">Create Account</Link>
            </>
          )}
        </div>
      )}
    </header>
  )
}
