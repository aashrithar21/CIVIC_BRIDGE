import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, CheckCircle, ClipboardList } from 'lucide-react'
import { complaintAPI } from '../services/api'
import type { Complaint } from '../types'
import hero from '../assets/hero.png'
export default function Home() {
 const [items,setItems]=useState<Complaint[]>([])
 const [state,setState]=useState('Loading reports…')
 const [attempt,setAttempt]=useState(0)
 useEffect(()=>{let active=true;complaintAPI.getAll().then(r=>{if(active){setItems(r.data.complaints || []);setState('')}}).catch(()=>{if(active)setState('Unable to connect to the server.')});return()=>{active=false}},[attempt])
 const resolved=items.filter(i=>i.status==='Resolved').length
 const active=items.filter(i=>!['Resolved','Rejected'].includes(i.status)).length
 return <main className="cb-home mx-auto max-w-7xl px-5 py-10">
 <section className="cb-hero"><div className="cb-hero-copy"><p className="cb-eyebrow"><span/> THE CIVIC NETWORK</p><h1>Better streets.<br/><em>Stronger<br className="cb-desktop-break"/> communities.</em></h1><p className="cb-intro">A direct connection between your neighbourhood and the people who can make it better.</p><div className="cb-hero-actions"><Link to="/report" className="cb-primary">Report an issue <ArrowRight size={19}/></Link><Link to="/explore" className="cb-secondary">Explore reports <ArrowRight size={16}/></Link></div></div><div className="cb-hero-visual"><img src={hero} alt="Community and city infrastructure"/><div className="cb-visual-caption"><MapPin size={20}/><div><strong>Change starts locally.</strong><span>Report. Track. Resolve.</span></div></div></div></section>
 <section className="cb-metrics" aria-label="Community statistics">{[{label:'Reported issues',value:items.length,Icon:ClipboardList},{label:'Resolved',value:resolved,Icon:CheckCircle},{label:'Active issues',value:active,Icon:MapPin}].map(({label,value,Icon})=><div key={label}><Icon size={22}/><div><p>{label}</p><strong>{state?'—':value}</strong></div></div>)}</section>
 <section className="cb-recent"><div className="cb-section-head"><div><p className="cb-kicker">AROUND YOUR CITY</p><h2>Recent reports</h2></div><Link to="/explore" className="cb-text-link">View all reports <ArrowRight size={17}/></Link></div>{state?<div className="cb-state" role="status">{state}{state.startsWith('Unable')&&<button className="cb-action" onClick={()=>{setState('Loading reports…');setAttempt(a=>a+1)}}>Try again</button>}</div>:!items.length?<div className="cb-state">No reports yet. <Link to="/report" className="cb-text-link">Be the first to report an issue.</Link></div>:<div className="cb-report-grid">{items.slice(0,3).map(i=><Link key={i.id} to={`/issues/${i.id}`} className="cb-report-card">{i.image?<img loading="lazy" src={`http://localhost:5000${i.image}`} alt={i.title}/>:<div className="cb-no-photo"><MapPin size={32}/><span>No photograph</span></div>}<div className="cb-report-body"><span className="cb-kicker">{i.category}</span><span className="cb-status">{i.status}</span><h3>{i.title}</h3><p><MapPin size={15}/>{i.address}</p><span className="cb-text-link">View report <ArrowRight size={15}/></span></div></Link>)}</div>}</section>
 <section className="cb-discover"><Link to="/map"><MapPin size={28}/><div><h2>See the bigger picture.</h2><p>Find individual reports and issue concentrations on the city map.</p></div><ArrowRight/></Link><Link to="/transparency"><CheckCircle size={28}/><div><h2>Progress, in public.</h2><p>Explore resolution rates and department performance.</p></div><ArrowRight/></Link></section></main>
}
