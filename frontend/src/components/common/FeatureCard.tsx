
import type { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  title: string
  description: string
  icon: LucideIcon
}

export default function FeatureCard({
  title,
  description,
  icon: Icon,
}: FeatureCardProps) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-teal-200 hover:shadow-xl">

      <div className="inline-flex rounded-xl bg-teal-50 p-4 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
        <Icon size={25} />
      </div>

      <h3 className="mt-6 text-lg font-bold text-[#142B4A]">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {description}
      </p>

    </div>
  )
}
