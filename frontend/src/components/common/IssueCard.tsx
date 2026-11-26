
import { Link } from 'react-router-dom'
import { MapPin, ArrowUpRight, Users } from 'lucide-react'

interface IssueCardProps {
  id: string
  title: string
  category: string
  location: string
  status: string
  supporters: number
  image: string
}

export default function IssueCard({
  id,
  title,
  category,
  location,
  status,
  supporters,
  image,
}: IssueCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">

      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal-700 shadow">
          {category}
        </span>
      </div>

      <div className="p-5">

        <div className="flex items-center justify-between gap-3">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
            status === 'Resolved'
              ? 'bg-green-50 text-green-700'
              : 'bg-amber-50 text-amber-700'
          }`}>
            {status}
          </span>

          <span className="flex items-center gap-1 text-xs text-slate-500">
            <Users size={14} />
            {supporters} supporters
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#142B4A]">
          {title}
        </h3>

        <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} className="text-teal-600" />
          {location}
        </p>

        <Link
          to={`/issues/${id}`}
          className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-teal-700"
        >
          View Details
          <ArrowUpRight size={17} />
        </Link>

      </div>
    </div>
  )
}
