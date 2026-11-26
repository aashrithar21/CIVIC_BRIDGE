
export type UserRole = 'citizen' | 'staff' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: UserRole
}

export interface AuthResponse {
  success: boolean
  message: string
  token: string
  user: User
}

export interface ComplaintUpdate {
  status: string
  message: string
  updatedAt: string
  updatedBy?: string
}

export interface Complaint {
  id: string
  complaintNumber: string
  title: string
  description: string
  category: string
  department: string
  address: string
  latitude: number | null
  longitude: number | null
  image: string | null
  reportedBy: string
  citizenName: string
  status: string
  priorityScore?: number
  overdue?: boolean
  escalated?: boolean
  verified?: boolean
  repairRating?: number
  resolutionImage?: string
  priority: string
  supporters: string[]
  updates: ComplaintUpdate[]
  createdAt: string
  updatedAt: string
}

export interface ComplaintResponse {
  success: boolean
  count?: number
  message?: string
  complaints?: Complaint[]
  complaint?: Complaint
  supportCount?: number
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data?: T
}
