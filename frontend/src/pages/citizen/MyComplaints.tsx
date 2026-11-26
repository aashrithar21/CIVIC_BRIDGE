
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import DashboardLayout from '../../layouts/DashboardLayout'
import { complaintAPI } from '../../services/api'
import type { Complaint } from '../../types'

export default function MyComplaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    complaintAPI.getMine()
      .then((res) => setComplaints(res.data.complaints || []))
      .catch((err: unknown) => setError(
        axios.isAxiosError(err) ? err.response?.data?.message || 'Unable to load complaints.' : 'Something went wrong.'
      ))
      .finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout title="My Complaints">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="mb-5 text-lg font-bold text-[#142B4A]">Your submitted reports</h2>

        {loading ? <p className="py-8 text-center text-slate-500">Loading...</p> :
          error ? <p className="py-8 text-center text-red-600">{error}</p> :
          complaints.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-slate-500">No complaints submitted yet.</p>
              <Link to="/report" className="mt-3 inline-block font-semibold text-teal-700">Report an issue</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {complaints.map((item) => (
                <Link key={item.id} to={`/issues/${item.id}`} className="block rounded-xl border border-slate-200 p-4 transition hover:border-teal-400">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-[#142B4A]">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-500">{item.category} · {item.department}</p>
                      <p className="mt-2 text-xs text-slate-400">{item.complaintNumber} · {new Date(item.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{item.status}</span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-slate-600">{item.description}</p>
                </Link>
              ))}
            </div>
          )}
      </div>
    </DashboardLayout>
  )
}
