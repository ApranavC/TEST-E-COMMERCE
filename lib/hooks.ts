import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from './api'
import { Pandit, PujaType, Booking, Review } from '@/types'

// Pandit hooks
export const usePandits = (params?: any) => {
  return useQuery({
    queryKey: ['pandits', params],
    queryFn: () => api.getPandits(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export const usePanditDetails = (id: string) => {
  return useQuery({
    queryKey: ['pandit', id],
    queryFn: () => api.getPanditDetails(id),
    enabled: !!id,
  })
}

export const usePanditAvailability = (id: string, date?: string) => {
  return useQuery({
    queryKey: ['pandit-availability', id, date],
    queryFn: () => api.getPanditAvailability(id, date),
    enabled: !!id,
  })
}

export const usePanditReviews = (id: string) => {
  return useQuery({
    queryKey: ['pandit-reviews', id],
    queryFn: () => api.getPanditReviews(id),
    enabled: !!id,
  })
}

// Puja Type hooks
export const usePujaTypes = (params?: any) => {
  return useQuery({
    queryKey: ['puja-types', params],
    queryFn: () => api.getPujaTypes(params),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export const usePujaTypeDetails = (id: string) => {
  return useQuery({
    queryKey: ['puja-type', id],
    queryFn: () => api.getPujaTypeDetails(id),
    enabled: !!id,
  })
}

// Booking hooks
export const useBookings = (params?: any) => {
  return useQuery({
    queryKey: ['bookings', params],
    queryFn: () => api.getBookings(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

export const useBookingDetails = (id: string) => {
  return useQuery({
    queryKey: ['booking', id],
    queryFn: () => api.getBookingDetails(id),
    enabled: !!id,
  })
}

export const useCreateBooking = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (bookingData: any) => api.createBooking(bookingData),
    onSuccess: () => {
      // Invalidate and refetch bookings
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}

export const useUpdateBooking = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => 
      api.updateBooking(id, data),
    onSuccess: (_, { id }) => {
      // Invalidate specific booking and bookings list
      queryClient.invalidateQueries({ queryKey: ['booking', id] })
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}

export const useCancelBooking = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (id: string) => api.cancelBooking(id),
    onSuccess: (_, id) => {
      // Invalidate specific booking and bookings list
      queryClient.invalidateQueries({ queryKey: ['booking', id] })
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}

// Review hooks
export const useReviews = (params?: any) => {
  return useQuery({
    queryKey: ['reviews', params],
    queryFn: () => api.getReviews(params),
  })
}

export const useCreateReview = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (reviewData: any) => api.createReview(reviewData),
    onSuccess: (_, variables) => {
      // Invalidate reviews for the specific pandit
      if (variables.panditId) {
        queryClient.invalidateQueries({ queryKey: ['pandit-reviews', variables.panditId] })
      }
      queryClient.invalidateQueries({ queryKey: ['reviews'] })
    },
  })
}

// Search hooks
export const useSearch = (query: string, filters?: any) => {
  return useQuery({
    queryKey: ['search', query, filters],
    queryFn: () => api.search(query, filters),
    enabled: !!query,
  })
}

export const useSearchPandits = (query: string, filters?: any) => {
  return useQuery({
    queryKey: ['search-pandits', query, filters],
    queryFn: () => api.searchPandits(query, filters),
    enabled: !!query,
  })
}

export const useSearchPujaTypes = (query: string, filters?: any) => {
  return useQuery({
    queryKey: ['search-puja-types', query, filters],
    queryFn: () => api.searchPujaTypes(query, filters),
    enabled: !!query,
  })
}

// Auth hooks
export const useLogin = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (credentials: { email: string; password: string }) => 
      api.login(credentials),
    onSuccess: (data) => {
      // Store token
      if (data.token) {
        localStorage.setItem('auth-token', data.token)
      }
      // Invalidate user-related queries
      queryClient.invalidateQueries({ queryKey: ['user'] })
    },
  })
}

export const useRegister = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (userData: { name: string; email: string; password: string; phone?: string }) => 
      api.register(userData),
    onSuccess: (data) => {
      // Store token if auto-login is enabled
      if (data.token) {
        localStorage.setItem('auth-token', data.token)
      }
      // Invalidate user-related queries
      queryClient.invalidateQueries({ queryKey: ['user'] })
    },
  })
}

export const useLogout = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: () => api.logout(),
    onSuccess: () => {
      // Clear token
      localStorage.removeItem('auth-token')
      // Clear all queries
      queryClient.clear()
    },
  })
}

// User profile hooks
export const useProfile = () => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => api.getProfile(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export const useUpdateProfile = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (profileData: any) => api.updateProfile(profileData),
    onSuccess: () => {
      // Invalidate profile query
      queryClient.invalidateQueries({ queryKey: ['profile'] })
    },
  })
} 