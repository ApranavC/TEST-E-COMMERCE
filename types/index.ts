export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  role: 'user' | 'pandit' | 'admin'
  createdAt: Date
}

export interface Pandit {
  id: string
  name: string
  email: string
  phone: string
  avatar: string
  languages: string[]
  specializations: string[]
  experience: number
  rating: number
  totalReviews: number
  baseDakshina: number
  isVerified: boolean
  isAvailable: boolean
  location: string
  bio: string
  certificates: string[]
  createdAt: Date
}

export interface PujaType {
  id: string
  name: string
  description: string
  image: string
  duration: number // in minutes
  basePrice: number
  category: string
  isPopular: boolean
  requirements: string[]
  benefits: string[]
}

export interface Booking {
  id: string
  userId: string
  panditId: string
  pujaTypeId: string
  scheduledDate: Date
  scheduledTime: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  dakshina: number
  specialRequirements?: string
  createdAt: Date
  updatedAt: Date
}

export interface Review {
  id: string
  bookingId: string
  userId: string
  panditId: string
  rating: number
  comment: string
  createdAt: Date
}

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  type: 'text' | 'image' | 'file'
  isRead: boolean
  createdAt: Date
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  isRead: boolean
  createdAt: Date
}

export interface TimeSlot {
  id: string
  panditId: string
  date: string
  time: string
  isAvailable: boolean
  isBooked: boolean
}

export interface SearchFilters {
  pujaType?: string
  language?: string
  date?: string
  priceRange?: [number, number]
  rating?: number
  location?: string
}

export interface PaymentDetails {
  id: string
  bookingId: string
  amount: number
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  method: 'card' | 'upi' | 'netbanking' | 'wallet'
  transactionId?: string
  createdAt: Date
} 