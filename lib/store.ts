import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { User, Pandit, PujaType, Booking } from '@/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (user: User) => void
  logout: () => void
  setLoading: (loading: boolean) => void
}

interface BookingState {
  selectedPuja: PujaType | null
  selectedPandit: Pandit | null
  selectedDate: Date | null
  selectedTimeSlot: string | null
  specialRequirements: string
  setSelectedPuja: (puja: PujaType | null) => void
  setSelectedPandit: (pandit: Pandit | null) => void
  setSelectedDate: (date: Date | null) => void
  setSelectedTimeSlot: (slot: string | null) => void
  setSpecialRequirements: (requirements: string) => void
  clearBooking: () => void
}

interface UIState {
  sidebarOpen: boolean
  searchFilters: any
  notifications: any[]
  setSidebarOpen: (open: boolean) => void
  setSearchFilters: (filters: any) => void
  addNotification: (notification: any) => void
  removeNotification: (id: string) => void
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        login: (user) => set({ user, isAuthenticated: true }),
        logout: () => set({ user: null, isAuthenticated: false }),
        setLoading: (isLoading) => set({ isLoading }),
      }),
      {
        name: 'auth-storage',
      }
    )
  )
)

export const useBookingStore = create<BookingState>()(
  devtools(
    (set) => ({
      selectedPuja: null,
      selectedPandit: null,
      selectedDate: null,
      selectedTimeSlot: null,
      specialRequirements: '',
      setSelectedPuja: (selectedPuja) => set({ selectedPuja }),
      setSelectedPandit: (selectedPandit) => set({ selectedPandit }),
      setSelectedDate: (selectedDate) => set({ selectedDate }),
      setSelectedTimeSlot: (selectedTimeSlot) => set({ selectedTimeSlot }),
      setSpecialRequirements: (specialRequirements) => set({ specialRequirements }),
      clearBooking: () => set({
        selectedPuja: null,
        selectedPandit: null,
        selectedDate: null,
        selectedTimeSlot: null,
        specialRequirements: '',
      }),
    })
  )
)

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      sidebarOpen: false,
      searchFilters: {},
      notifications: [],
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      setSearchFilters: (searchFilters) => set({ searchFilters }),
      addNotification: (notification) => set((state) => ({
        notifications: [...state.notifications, notification],
      })),
      removeNotification: (id) => set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id),
      })),
    })
  )
) 