
import { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../../layouts/DashboardLayout'
import { complaintAPI } from '../../services/api'
import type { Complaint } from '../../types'

const statuses = [
  'Submitted',
  'Under Review',
  'Assigned',
  'In Progress',
  'Resolved',
  'Rejected',
]

export default function StaffDashboard({ admin = false }: { admin?: boolean }) {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function loadComplaints() {
    try {
      const response = await complaintAPI.getAll()
      setComplaints(response.data.complaints || [])
    } catch {
      setError('Unable to load complaints. Please refresh.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadComplaints()
  }, [])

  async function changeStatus(id: string, status: string) {
    setMessage('')
    setError('')
    try {
      await complaintAPI.updateStatus(id, status, `Status updated to ${status}`)
      setComplaints((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, status } : item
        )
      )
      setMessage('Complaint status updated successfully.')
    } catch (err: unknown) {
      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || 'Unable to update status.'
          : 'Something went wrong.'
      )
    }
  }

  const resolved = complaints.filter((c) => c.status === 'Resolved').length
  const active = complaints.filter((c) => !['Resolved', 'Rejected'].includes(c.status)).length

  return (
    <DashboardLayout title={admin ? 'Administration Dashboard' : 'Staff Dashboard'}>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ['Total Complaints', complaints.length],
          ['Active Complaints', active],
          ['Resolved Complaints', resolved],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-3xl font-bold text-[#142B4A]">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-lg font-bold text-[#142B4A]">Complaint Management</h2>

        {message && <p className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}
        {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        {loading ? <p className="py-8 text-center text-slate-500">Loading complaints...</p> :
          complaints.length === 0 ? (
            <p className="py-8 text-center text-slate-500">No complaints have been reported.</p>
          ) : (
            <div className="space-y-4">
              {complaints.map((item) => (
                <div key={item.id} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-[#142B4A]">{item.title}</h3>
                      <p className="mt-1 text-xs text-slate-500">{item.category} · {item.department}</p>
                      <p className="mt-1 text-xs text-slate-500">Reported by: {item.citizenName}</p>
                    </div>
                    <span className="h-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{item.status}</span>
                  </div>

                  <p className="mt-3 text-sm text-slate-600">{item.description}</p>
                  <p className="mt-2 text-xs text-slate-500">{item.address}</p>

                  {item.image && (
                    <img
                      src={`http://localhost:5000${item.image}`}
                      alt="Complaint evidence"
                      className="mt-3 max-h-44 rounded-lg object-cover"
                    />
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <label className="text-sm font-semibold text-slate-700">Update status</label>
                    <select
                      value={item.status}
                      onChange={(e) => changeStatus(item.id, e.target.value)}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                      {statuses.map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>
    </DashboardLayout>
  )
}
