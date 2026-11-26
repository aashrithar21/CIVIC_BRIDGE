
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, MapPin } from 'lucide-react'
import { complaintAPI } from '../services/api'
import type { Complaint } from '../types'

export default function ExploreIssues() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('recent')
  const [savedOnly, setSavedOnly] = useState(false)
  const [saved, setSaved] = useState<string[]>(() => { try { const v = JSON.parse(localStorage.getItem('civicbridge_saved') || '[]'); return Array.isArray(v) ? v.filter((x: unknown) => typeof x === 'string') : [] } catch { return [] } })
  function toggleSaved(id: string) { const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id]; setSaved(next); try { localStorage.setItem('civicbridge_saved', JSON.stringify(next)) } catch { /* storage unavailable */ } }
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    complaintAPI.getAll()
      .then((res) => setComplaints(res.data.complaints || []))
      .catch(() => setError('Unable to load community reports.'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = complaints.filter((item) => {
    const term = search.toLowerCase()
    const matchesSearch = `${item.title} ${item.description} ${item.address} ${item.category}`.toLowerCase().includes(term)
    const matchesStatus = !status || (status === 'Ongoing' ? ['Submitted','Under Review','Assigned'].includes(item.status) : item.status === status)
    return matchesSearch && matchesStatus && (!category || item.category === category) && (!savedOnly || saved.includes(item.id))
  }).sort((a,b) => sort === 'popular' ? (b.supporters?.length || 0) - (a.supporters?.length || 0) : sort === 'oldest' ? Date.parse(a.createdAt)-Date.parse(b.createdAt) : Date.parse(b.createdAt)-Date.parse(a.createdAt))

  return (
    <main className="min-h-[75vh] bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <p className="font-semibold text-teal-600">COMMUNITY REPORTS</p>
        <h1 className="mt-2 text-3xl font-bold text-[#142B4A]">Explore Civic Issues</h1>
        <p className="mt-3 text-slate-500">Discover problems reported in your community.</p>

        <div className="mt-6 flex flex-wrap gap-2">{[['','All reports'],['Ongoing','Ongoing'],['In Progress','In progress'],['Resolved','Completed']].map(([value,label]) => <button key={label} aria-pressed={status===value} onClick={()=>setStatus(value)} className={`rounded-full border px-4 py-2 text-sm font-semibold ${status===value?'bg-[#142B4A] text-white':'bg-white text-slate-700'}`}>{label}</button>)}</div>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_180px_180px_160px]">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4">
            <Search size={20} className="text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search reports" placeholder="Search by issue, category or location..." className="w-full py-3 outline-none" />
          </div>
          <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
            <option value="">All statuses</option>
            <option>Ongoing</option>
            <option>Submitted</option>
            <option>Under Review</option>
            <option>Assigned</option>
            <option>In Progress</option>
            <option>Resolved</option>
            <option>Rejected</option>
          </select>
          <select aria-label="Category" value={category} onChange={e=>setCategory(e.target.value)} className="rounded-xl border bg-white p-3"><option value="">All categories</option>{['Road Damage','Garbage','Water Leakage','Streetlight','Drainage','Other'].map(c=><option key={c}>{c}</option>)}</select>
          <select aria-label="Sort reports" value={sort} onChange={e=>setSort(e.target.value)} className="rounded-xl border bg-white p-3"><option value="recent">Newest first</option><option value="oldest">Oldest first</option><option value="popular">Most supported</option></select>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600"><span>{filtered.length} reports</span><label><input type="checkbox" checked={savedOnly} onChange={e=>setSavedOnly(e.target.checked)}/> Saved only</label><button className="text-teal-700 underline" onClick={()=>{setSearch('');setStatus('');setCategory('');setSort('recent');setSavedOnly(false)}}>Reset filters</button></div>

        {loading ? <p className="py-16 text-center text-slate-500">Loading community reports...</p> :
          error ? <p className="py-16 text-center text-red-600">{error}</p> :
          filtered.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <Search size={32} className="mx-auto text-slate-300" />
              <h2 className="mt-4 font-bold text-[#142B4A]">No matching issues found</h2>
              <p className="mt-2 text-sm text-slate-500">Try another search or filter.</p>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <article key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-md">
                  <Link to={`/issues/${item.id}`}>
                  {item.image ? (
                    <img loading="lazy" src={`http://localhost:5000${item.image}`} alt={item.title} className="h-44 w-full object-cover" />
                  ) : (
                    <div className="flex h-44 items-center justify-center bg-slate-100 text-slate-400">No photograph</div>
                  )}
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-teal-700">{item.category}</span>
                      <span className={`rounded-full ${item.status === 'Resolved' ? 'bg-green-100 text-green-800' : item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'} px-2.5 py-1 text-xs`}>{item.status}</span>
                    </div>
                    <h2 className="mt-3 font-bold text-[#142B4A]"><Link to={`/issues/${item.id}`}>{item.title}</Link></h2>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-500">{item.description}</p>
                    <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><MapPin size={14} />{item.address}</p>
                    <p className="mt-2 text-xs text-slate-600">{item.supporters?.length || 0} community supporters</p>
                    <div className="mt-4 flex justify-between gap-2 border-t pt-3 text-sm"><Link className="font-semibold text-teal-700" to={`/issues/${item.id}`}>View details →</Link><Link to={`/map?issue=${item.id}`} className="text-teal-700">Map</Link><button aria-pressed={saved.includes(item.id)} onClick={()=>toggleSaved(item.id)} className="text-slate-700">{saved.includes(item.id) ? '★ Saved' : '☆ Save'}</button></div>
                  </div>
                </article>
              ))}
            </div>
          )}
      </div>
    </main>
  )
}
