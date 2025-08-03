import axios from 'axios'
import { QueryClient } from '@tanstack/react-query'

// API Base URL - replace with your backend URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth-token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth-token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Create React Query client
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
})

// API endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  
  // Users
  USERS: '/users',
  USER_PROFILE: '/users/profile',
  
  // Pandits
  PANDITS: '/pandits',
  PANDIT_DETAILS: (id: string) => `/pandits/${id}`,
  PANDIT_AVAILABILITY: (id: string) => `/pandits/${id}/availability`,
  PANDIT_REVIEWS: (id: string) => `/pandits/${id}/reviews`,
  
  // Puja Types
  PUJA_TYPES: '/puja-types',
  PUJA_TYPE_DETAILS: (id: string) => `/puja-types/${id}`,
  
  // Bookings
  BOOKINGS: '/bookings',
  BOOKING_DETAILS: (id: string) => `/bookings/${id}`,
  CREATE_BOOKING: '/bookings',
  UPDATE_BOOKING: (id: string) => `/bookings/${id}`,
  CANCEL_BOOKING: (id: string) => `/bookings/${id}/cancel`,
  
  // Reviews
  REVIEWS: '/reviews',
  CREATE_REVIEW: '/reviews',
  
  // Messages
  MESSAGES: '/messages',
  CONVERSATIONS: '/conversations',
  
  // Search
  SEARCH: '/search',
  SEARCH_PANDITS: '/search/pandits',
  SEARCH_PUJA_TYPES: '/search/puja-types',
}

// API response types
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// API functions
export const api = {
  // Auth
  login: async (credentials: { email: string; password: string }) => {
    const response = await apiClient.post(API_ENDPOINTS.LOGIN, credentials)
    return response.data
  },
  
  register: async (userData: { name: string; email: string; password: string; phone?: string }) => {
    const response = await apiClient.post(API_ENDPOINTS.REGISTER, userData)
    return response.data
  },
  
  logout: async () => {
    const response = await apiClient.post(API_ENDPOINTS.LOGOUT)
    return response.data
  },
  
  // Users
  getProfile: async () => {
    const response = await apiClient.get(API_ENDPOINTS.USER_PROFILE)
    return response.data
  },
  
  updateProfile: async (profileData: any) => {
    const response = await apiClient.put(API_ENDPOINTS.USER_PROFILE, profileData)
    return response.data
  },
  
  // Pandits
  getPandits: async (params?: any) => {
    const response = await apiClient.get(API_ENDPOINTS.PANDITS, { params })
    return response.data
  },
  
  getPanditDetails: async (id: string) => {
    const response = await apiClient.get(API_ENDPOINTS.PANDIT_DETAILS(id))
    return response.data
  },
  
  getPanditAvailability: async (id: string, date?: string) => {
    const response = await apiClient.get(API_ENDPOINTS.PANDIT_AVAILABILITY(id), {
      params: { date }
    })
    return response.data
  },
  
  // Puja Types
  getPujaTypes: async (params?: any) => {
    const response = await apiClient.get(API_ENDPOINTS.PUJA_TYPES, { params })
    return response.data
  },
  
  getPujaTypeDetails: async (id: string) => {
    const response = await apiClient.get(API_ENDPOINTS.PUJA_TYPE_DETAILS(id))
    return response.data
  },
  
  // Bookings
  getBookings: async (params?: any) => {
    const response = await apiClient.get(API_ENDPOINTS.BOOKINGS, { params })
    return response.data
  },
  
  getBookingDetails: async (id: string) => {
    const response = await apiClient.get(API_ENDPOINTS.BOOKING_DETAILS(id))
    return response.data
  },
  
  createBooking: async (bookingData: any) => {
    const response = await apiClient.post(API_ENDPOINTS.CREATE_BOOKING, bookingData)
    return response.data
  },
  
  updateBooking: async (id: string, bookingData: any) => {
    const response = await apiClient.put(API_ENDPOINTS.UPDATE_BOOKING(id), bookingData)
    return response.data
  },
  
  cancelBooking: async (id: string) => {
    const response = await apiClient.post(API_ENDPOINTS.CANCEL_BOOKING(id))
    return response.data
  },
  
  // Reviews
  getReviews: async (params?: any) => {
    const response = await apiClient.get(API_ENDPOINTS.REVIEWS, { params })
    return response.data
  },
  
  createReview: async (reviewData: any) => {
    const response = await apiClient.post(API_ENDPOINTS.CREATE_REVIEW, reviewData)
    return response.data
  },
  
  // Search
  search: async (query: string, filters?: any) => {
    const response = await apiClient.get(API_ENDPOINTS.SEARCH, {
      params: { q: query, ...filters }
    })
    return response.data
  },
  
  searchPandits: async (query: string, filters?: any) => {
    const response = await apiClient.get(API_ENDPOINTS.SEARCH_PANDITS, {
      params: { q: query, ...filters }
    })
    return response.data
  },
  
  searchPujaTypes: async (query: string, filters?: any) => {
    const response = await apiClient.get(API_ENDPOINTS.SEARCH_PUJA_TYPES, {
      params: { q: query, ...filters }
    })
    return response.data
  },
} 