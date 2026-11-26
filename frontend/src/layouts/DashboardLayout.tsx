
import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, FilePlus2, ClipboardList, Search } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export default function DashboardLayout({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const { user } = useAuth()

  const links = user?.role === 'citizen'
    ? [
        { to: '/citizen/dashboard', label: 'Overview', icon: LayoutDashboard },
        { to: '/report', label: 'Report an Issue', icon: FilePlus2 },
        { to: '/citizen/complaints', label: 'My Complaints', icon: ClipboardList },
        { to: '/explore', label: 'Explore Issues', icon: Search },
      ]
    : [
        { to: user?.role === 'admin' ? '/admin/dashboard' : '/staff/dashboard', label: 'Overview', icon: LayoutDashboard },
        { to: '/explore', label: 'All Complaints', icon: ClipboardList },
      ]

  return (
    <main className="min-h-[75vh] bg-slate-50 px-4 py-8 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7">
          <p className="text-sm font-semibold text-teal-700">CIVICBRIDGE WORKSPACE</p>
          <h1 className="mt-1 text-3xl font-bold text-[#142B4A]">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">Welcome, {user?.name}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-[220px_1fr]">
          <aside className="cb-sidebar h-fit rounded-2xl border border-slate-200 bg-white p-3">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className="mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-teal-50 hover:text-teal-800">
                <Icon size={18} /> {label}
              </NavLink>
            ))}
          </aside>
          <section className="min-w-0">{children}</section>
        </div>
      </div>
    </main>
  )
}
