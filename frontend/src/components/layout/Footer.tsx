
import { Link } from 'react-router-dom'
import {
  Building2,
  Mail,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#10243E] text-white">

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">

        <div className="md:col-span-2">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-500 p-2.5">
              <Building2 size={24} />
            </div>

            <h2 className="text-2xl font-extrabold">
              CivicBridge
            </h2>
          </div>

          <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">
            Connecting citizens, communities and local authorities
            to create cleaner, safer and more sustainable cities.
          </p>

          <p className="mt-5 text-sm font-medium text-teal-300">
            Connecting Citizens. Improving Cities.
          </p>

        </div>

        <div>
          <h3 className="mb-5 font-bold">Explore</h3>

          <div className="flex flex-col gap-4 text-sm text-slate-300">
            <Link to="/">Home</Link>
            <Link to="/explore">Explore Issues</Link>
            <Link to="/map">City Map</Link>
            <Link to="/transparency">Transparency</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Get Involved</h3>

          <div className="flex flex-col gap-4 text-sm text-slate-300">
            <Link to="/report">Report an Issue</Link>
            <Link to="/register">Join Community</Link>
            <Link to="/login">Login</Link>
          </div>

          <div className="mt-7 space-y-3 text-sm text-slate-300">
            <p className="flex items-center gap-2">
              <Mail size={16} />
              support@civicbridge.in
            </p>

            <p className="flex items-center gap-2">
              <MapPin size={16} />
              Connecting Communities
            </p>
          </div>
        </div>

      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-6 text-xs text-slate-400 md:flex-row">

          <p>
            © {new Date().getFullYear()} CivicBridge. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Built for better communities
            <ArrowUpRight size={14} />
          </p>

        </div>
      </div>

    </footer>
  )
}
