import LiveMap from '../components/common/LiveMap'

import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, MapPin, FileText, Loader2 } from 'lucide-react'
import axios from 'axios'
import { complaintAPI } from '../services/api'

const categories = [
  'Road Damage',
  'Garbage',
  'Water Leakage',
  'Streetlight',
  'Drainage',
  'Other',
]

export default function ReportIssue() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [address, setAddress] = useState('')
  const [image, setImage] = useState<File | null>(null)
  const [latitude, setLatitude] = useState<number | null>(null)
  const [longitude, setLongitude] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)

  function detectLocation() {
    if (!navigator.geolocation) {
      setError('Location detection is not supported by this browser.')
      return
    }

    setLocationLoading(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude)
        setLongitude(position.coords.longitude)
        setLocationLoading(false)
        setError('')
      },
      () => {
        setError('Unable to detect location. Please allow location access or enter your address.')
        setLocationLoading(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (latitude === null || longitude === null) { setError('Choose the issue location on the map or use GPS.'); return }

    if (image && !['image/jpeg', 'image/png', 'image/webp'].includes(image.type)) {
      setError('Please upload a JPG, PNG or WEBP image.')
      return
    }

    if (image && image.size > 5 * 1024 * 1024) {
      setError('Image size must be 5 MB or smaller.')
      return
    }

    const data = new FormData()
    data.append('title', title)
    data.append('category', category)
    data.append('description', description)
    data.append('address', address)

    if (image) data.append('image', image)
    if (latitude !== null) data.append('latitude', String(latitude))
    if (longitude !== null) data.append('longitude', String(longitude))

    setLoading(true)

    try {
      await complaintAPI.create(data)
      navigate('/citizen/complaints')
    } catch (err: unknown) {
      setError(
        axios.isAxiosError(err)
          ? err.response?.data?.message || 'Unable to submit your complaint.'
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-[75vh] bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="font-semibold text-teal-600">MAKE YOUR VOICE HEARD</p>
          <h1 className="mt-2 text-3xl font-bold text-[#142B4A]">Report a Civic Issue</h1>
          <p className="mt-3 text-slate-500">Help improve your community by reporting an issue.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <div>
            <label htmlFor="report-title" className="mb-2 block text-sm font-semibold">Issue Title</label>
            <input id="report-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} required placeholder="Example: Damaged road near main street" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600" />
          </div>

          <div>
            <label htmlFor="report-category" className="mb-2 block text-sm font-semibold">Category</label>
            <select id="report-category" value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none">
              <option value="">Select category</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="report-description" className="mb-2 block text-sm font-semibold">Description</label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 text-slate-400" size={18} />
              <textarea id="report-description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} maxLength={2000} required placeholder="Describe the problem and its impact..." className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-teal-600" />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Upload Photograph (optional)</label>
            <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-300 p-7 hover:border-teal-500">
              <Camera size={30} className="text-teal-600" />
              <span className="mt-3 text-sm font-semibold text-slate-700">
                {image ? image.name : 'Click to upload an image'}
              </span>
              <span className="mt-1 text-xs text-slate-400">JPG, PNG or WEBP · Maximum 5 MB</span>
              <input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Upload complaint photograph" className="sr-only" onChange={(e) => setImage(e.target.files?.[0] || null)} />
            </label>
            {image && (
              <button type="button" onClick={() => setImage(null)} className="mt-2 text-sm text-red-600">Remove image</button>
            )}
          </div>

          <div>
            <label htmlFor="report-address" className="mb-2 block text-sm font-semibold">Address or Landmark</label>
            <input id="report-address" value={address} onChange={(e) => setAddress(e.target.value)} maxLength={300} required placeholder="Enter nearby address or landmark" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600" />

            <button type="button" onClick={detectLocation} disabled={locationLoading} className="mt-3 flex items-center gap-2 text-sm font-semibold text-teal-700 disabled:opacity-50">
              <MapPin size={17} />
              {locationLoading ? 'Detecting location...' : 'Detect My Location'}
            </button>
            <p className="my-3 text-sm text-slate-500">Or click the map to place the issue pin.</p>
            <LiveMap items={[]} point={latitude !== null && longitude !== null ? [latitude, longitude] : undefined} onPick={(lat,lon)=>{setLatitude(lat);setLongitude(lon)}}/>
            {latitude !== null && longitude !== null && (
              <p className="mt-2 text-xs text-green-700">GPS coordinates captured successfully.</p>
            )}
          </div>

          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

          <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#142B4A] py-3.5 font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60">
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>
      </div>
    </main>
  )
}
