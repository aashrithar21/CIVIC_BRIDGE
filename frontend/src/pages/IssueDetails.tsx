
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, CalendarDays, Heart } from 'lucide-react'
import axios from 'axios'
import api, { complaintAPI } from '../services/api'
import { useAuth } from '../hooks/useAuth'
import type { Complaint } from '../types'

export default function IssueDetails() {
  const { id = '' } = useParams()
  const { user } = useAuth()
  const [complaint, setComplaint] = useState<Complaint | null>(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    complaintAPI.getOne(id)
      .then((res) => setComplaint(res.data.complaint))
      .catch(() => setMessage('Unable to find this complaint.'))
      .finally(() => setLoading(false))
  }, [id])

  async function supportComplaint() {
    if (!user) {
      setMessage('Please log in to support this complaint.')
      return
    }

    try {
      const response = await complaintAPI.support(id)
      setComplaint((current) => current ? {
        ...current,
        supporters: [...(current.supporters || []), user.id],
      } : current)
      setMessage(response.data.message)
    } catch (err: unknown) {
      setMessage(
        axios.isAxiosError(err)
          ? err.response?.data?.message || 'Unable to record support.'
          : 'Something went wrong.'
      )
    }
  }

  if (loading) return <p className="p-16 text-center">Loading complaint...</p>

  if (!complaint) {
    return <main className="p-16 text-center"><p>{message || 'Complaint not found.'}</p><Link to="/explore" className="text-teal-700">Back to issues</Link></main>
  }

  async function review(action:string,rating?:number){try{const r=await api.post(`/complaints/${id}/review`,{action,rating});setComplaint(r.data.complaint);setMessage(r.data.message)}catch{setMessage('Unable to save review.')}}
  async function proof(file:File){try{const data=new FormData();data.append('image',file);const r=await api.post(`/complaints/${id}/proof`,data);setComplaint(r.data.complaint);setMessage(r.data.message)}catch{setMessage('Unable to upload repair photo.')}}
  const alreadySupported = Boolean(user && complaint.supporters?.includes(user.id))
  const ownComplaint = user?.id === complaint.reportedBy

  return (
    <main className="min-h-[75vh] bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-4xl">
        <Link to="/explore" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700"><ArrowLeft size={17} /> Back to Issues</Link>

        <article className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {complaint.image && <img src={`http://localhost:5000${complaint.image}`} alt={complaint.title} className="max-h-96 w-full object-cover" />}
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold text-teal-700">{complaint.category}</span>
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{complaint.status}</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold text-[#142B4A]">{complaint.title}</h1>
            <p className="mt-3 text-sm text-slate-500">Reference: {complaint.complaintNumber}</p>
            <p className="mt-6 leading-7 text-slate-700">{complaint.description}</p>

            <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-2"><MapPin size={17} />{complaint.address}</span>
              <span className="flex items-center gap-2"><CalendarDays size={17} />{new Date(complaint.createdAt).toLocaleDateString()}</span>
            </div>

            <p className="mt-4 text-sm text-slate-500">Assigned department: <strong>{complaint.department}</strong></p>
            <p className="mt-2 text-sm text-slate-500">Priority: {complaint.priority}</p>
            {complaint.complaintNumber.startsWith('CB-DEMO-') && <p className="mt-2 text-xs text-slate-500">Sample report — illustrative location and status.</p>}
            <div className="mt-4 flex flex-wrap gap-4 text-sm"><button className="font-semibold text-teal-700" onClick={async()=>{try{await navigator.clipboard.writeText(window.location.href);setMessage('Report link copied.')}catch{setMessage('Copy the link from your browser address bar.')}}}>Copy report link</button><Link className="font-semibold text-teal-700" to={`/map?issue=${complaint.id}`}>Locate on city map →</Link>{complaint.latitude != null && complaint.longitude != null && <a className="font-semibold text-teal-700" href={`https://www.openstreetmap.org/?mlat=${complaint.latitude}&mlon=${complaint.longitude}#map=17/${complaint.latitude}/${complaint.longitude}`} target="_blank" rel="noreferrer">View location ↗</a>}</div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <button disabled={alreadySupported || ownComplaint} onClick={supportComplaint} className="flex items-center gap-2 rounded-xl bg-[#142B4A] px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50">
                <Heart size={17} /> {alreadySupported ? 'Supported' : ownComplaint ? 'Your complaint' : 'Support this issue'}
              </button>
              <span className="text-sm text-slate-500">{complaint.supporters?.length || 0} community supporters</span>
            </div>
            {message && <p className="mt-3 text-sm text-teal-700">{message}</p>}

            <section className="cb-panel mt-8 p-5"><h2 className="text-xl font-bold">Resolution centre</h2><p className="mt-2">Priority score: {complaint.priorityScore ?? 0}/100 {complaint.escalated?' · Escalation due':complaint.overdue?' · Overdue':''}</p>{complaint.verified&&<p>Citizen verified · {complaint.repairRating}/5</p>}{complaint.resolutionImage&&<div className="grid gap-4 sm:grid-cols-2 mt-4">{complaint.image&&<div>Before<img src={`http://localhost:5000${complaint.image}`} alt="Before repair"/></div>}<div>After<img src={`http://localhost:5000${complaint.resolutionImage}`} alt="After repair"/></div></div>}{user&&['staff','admin'].includes(user.role)&&<label className="block mt-4">Upload repair proof<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.target.files?.[0];if(f)void proof(f)}}/></label>}{ownComplaint&&complaint.status==='Resolved'&&<div className="mt-4 flex flex-wrap gap-2">{[1,2,3,4,5].map(n=><button className="cb-action" key={n} onClick={()=>void review('verify',n)}>Verify {n}/5</button>)}<button className="cb-action" onClick={()=>void review('reopen')}>Reopen issue</button></div>}</section>
            <div className="mt-8">
              <h2 className="text-lg font-bold text-[#142B4A]">Status Timeline</h2>
              <div className="mt-4 space-y-4">
                {(complaint.updates || []).map((update, index) => (
                  <div key={`${update.updatedAt}-${index}`} className="border-l-2 border-teal-500 pl-4">
                    <p className="font-semibold text-[#142B4A]">{update.status}</p>
                    <p className="mt-1 text-sm text-slate-600">{update.message}</p>
                    <p className="mt-1 text-xs text-slate-400">{new Date(update.updatedAt).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  )
}
