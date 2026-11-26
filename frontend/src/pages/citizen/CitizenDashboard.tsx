
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FilePlus2, ClipboardList, Clock, CheckCircle2 } from 'lucide-react'
import axios from 'axios'
import DashboardLayout from '../../layouts/DashboardLayout'
import { complaintAPI } from '../../services/api'
import type { Complaint } from '../../types'

export default function CitizenDashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    complaintAPI.getMine()
      .then((res) => setComplaints(res.data.complaints || []))
      .catch((err: unknown) => {
        setError(axios.isAxiosError(err) ? 'Unable to load your complaints.' : 'Something went wrong.')
      })
      .finally(() => setLoading(false))
  }, [])

  const resolved = complaints.filter((c) => c.status === 'Resolved').length
  const active = complaints.filter((c) => !['Resolved', 'Rejected'].includes(c.status)).length

  const stats = [
    { label: 'Total Reports', value: complaints.length, icon: ClipboardList },
    { label: 'In Progress', value: active, icon: Clock },
    { label: 'Resolved', value: resolved, icon: CheckCircle2 },
  ]

  return (
    <DashboardLayout title="Citizen Dashboard">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-slate-600">Your community activity at a glance.</p>
        <Link to="/report" className="flex items-center gap-2 rounded-xl bg-[#142B4A] px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700">
          <FilePlus2 size={17} /> Report an Issue
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <Icon className="text-teal-700" size={23} />
            <p className="mt-4 text-2xl font-bold text-[#142B4A]">{value}</p>
            <p className="mt-1 text-sm text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#142B4A]">Recent Complaints</h2>
          <Link to="/citizen/complaints" className="text-sm font-semibold text-teal-700">View all</Link>
        </div>

        {loading ? <p className="py-8 text-center text-slate-500">Loading complaints...</p> :
          error ? <p className="py-8 text-center text-red-600">{error}</p> :
          complaints.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-slate-500">You haven't submitted any complaints yet.</p>
              <Link to="/report" className="mt-3 inline-block font-semibold text-teal-700">Submit your first report</Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {complaints.slice(0, 5).map((item) => (
                <Link key={item.id} to={`/issues/${item.id}`} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div>
                    <p className="font-semibold text-[#142B4A]">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.category} · {new Date(item.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{item.status}</span>
                </Link>
              ))}
            </div>
          )}
      </div>
    </DashboardLayout>
  )
}
