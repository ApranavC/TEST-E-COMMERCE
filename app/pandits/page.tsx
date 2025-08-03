'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PanditCard from '@/components/cards/PanditCard'
import { Pandit } from '@/types'
import { Search, Filter, MapPin, Star, Grid, List } from 'lucide-react'
import { cn } from '@/lib/utils'

// Mock API data - replace with actual API calls
const allPandits: Pandit[] = [
  {
    id: '1',
    name: 'Pandit Rajesh Sharma',
    email: 'rajesh@puja.com',
    phone: '+91 98765 43210',
    avatar: 'https://picsum.photos/150/150?random=5',
    languages: ['Hindi', 'Sanskrit', 'English'],
    specializations: ['Satyanarayan Puja', 'Havan', 'Marriage Ceremonies'],
    experience: 15,
    rating: 4.8,
    totalReviews: 127,
    baseDakshina: 2500,
    isVerified: true,
    isAvailable: true,
    location: 'Mumbai, Maharashtra',
    bio: 'Experienced pandit with 15+ years of expertise in traditional ceremonies. Specializes in Satyanarayan Puja and marriage ceremonies.',
    certificates: ['Vedic Studies', 'Sanskrit Literature'],
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Pandit Priya Patel',
    email: 'priya@puja.com',
    phone: '+91 98765 43211',
    avatar: 'https://picsum.photos/150/150?random=6',
    languages: ['Gujarati', 'Hindi', 'English'],
    specializations: ['Griha Pravesh', 'Vastu Puja', 'Birthday Puja'],
    experience: 12,
    rating: 4.9,
    totalReviews: 89,
    baseDakshina: 2200,
    isVerified: true,
    isAvailable: true,
    location: 'Ahmedabad, Gujarat',
    bio: 'Dedicated female pandit specializing in house ceremonies and Vastu pujas. Known for her attention to detail.',
    certificates: ['Vastu Shastra', 'Griha Pravesh'],
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Pandit Amit Kumar',
    email: 'amit@puja.com',
    phone: '+91 98765 43212',
    avatar: 'https://picsum.photos/150/150?random=7',
    languages: ['Hindi', 'Bengali', 'English'],
    specializations: ['Havan', 'Anniversary Puja', 'Corporate Pujas'],
    experience: 18,
    rating: 4.7,
    totalReviews: 156,
    baseDakshina: 2800,
    isVerified: true,
    isAvailable: true,
    location: 'Kolkata, West Bengal',
    bio: 'Senior pandit with expertise in fire ceremonies and corporate events. Conducts ceremonies across India.',
    certificates: ['Fire Rituals', 'Corporate Ceremonies'],
    createdAt: new Date(),
  },
  {
    id: '4',
    name: 'Pandit Sunita Devi',
    email: 'sunita@puja.com',
    phone: '+91 98765 43213',
    avatar: 'https://picsum.photos/150/150?random=12',
    languages: ['Hindi', 'Marathi', 'English'],
    specializations: ['Marriage Ceremonies', 'Birthday Puja', 'Anniversary Puja'],
    experience: 10,
    rating: 4.6,
    totalReviews: 73,
    baseDakshina: 2000,
    isVerified: true,
    isAvailable: true,
    location: 'Pune, Maharashtra',
    bio: 'Experienced female pandit specializing in marriage ceremonies and family celebrations.',
    certificates: ['Marriage Rituals', 'Family Ceremonies'],
    createdAt: new Date(),
  },
  {
    id: '5',
    name: 'Pandit Ramesh Verma',
    email: 'ramesh@puja.com',
    phone: '+91 98765 43214',
    avatar: 'https://picsum.photos/150/150?random=13',
    languages: ['Hindi', 'Sanskrit', 'English'],
    specializations: ['Satyanarayan Puja', 'Vastu Puja', 'Corporate Pujas'],
    experience: 20,
    rating: 4.9,
    totalReviews: 203,
    baseDakshina: 3000,
    isVerified: true,
    isAvailable: true,
    location: 'Delhi, NCR',
    bio: 'Senior pandit with 20+ years of experience in traditional ceremonies and corporate events.',
    certificates: ['Vedic Studies', 'Corporate Rituals'],
    createdAt: new Date(),
  },
  {
    id: '6',
    name: 'Pandit Lakshmi Iyer',
    email: 'lakshmi@puja.com',
    phone: '+91 98765 43215',
    avatar: 'https://picsum.photos/150/150?random=14',
    languages: ['Tamil', 'Hindi', 'English'],
    specializations: ['Griha Pravesh', 'Birthday Puja', 'Anniversary Puja'],
    experience: 8,
    rating: 4.5,
    totalReviews: 45,
    baseDakshina: 1800,
    isVerified: true,
    isAvailable: true,
    location: 'Chennai, Tamil Nadu',
    bio: 'Dedicated pandit specializing in house ceremonies and family celebrations.',
    certificates: ['House Ceremonies', 'Family Rituals'],
    createdAt: new Date(),
  },
]

const locations = [
  'All Locations',
  'Mumbai, Maharashtra',
  'Ahmedabad, Gujarat',
  'Kolkata, West Bengal',
  'Pune, Maharashtra',
  'Delhi, NCR',
  'Chennai, Tamil Nadu',
]

const specializations = [
  'All Specializations',
  'Satyanarayan Puja',
  'Havan',
  'Griha Pravesh',
  'Vastu Puja',
  'Marriage Ceremonies',
  'Birthday Puja',
  'Anniversary Puja',
  'Corporate Pujas',
]

export default function PanditsPage() {
  const [pandits, setPandits] = useState<Pandit[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('All Locations')
  const [selectedSpecialization, setSelectedSpecialization] = useState('All Specializations')
  const [minRating, setMinRating] = useState(0)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Simulate API call
  useEffect(() => {
    const fetchPandits = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        setPandits(allPandits)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching pandits:', error)
        setLoading(false)
      }
    }

    fetchPandits()
  }, [])

  const filteredPandits = pandits.filter(pandit => {
    const matchesSearch = pandit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pandit.bio.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLocation = selectedLocation === 'All Locations' || pandit.location === selectedLocation
    const matchesSpecialization = selectedSpecialization === 'All Specializations' || 
                                 pandit.specializations.some(spec => spec === selectedSpecialization)
    const matchesRating = pandit.rating >= minRating
    return matchesSearch && matchesLocation && matchesSpecialization && matchesRating
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="animate-pulse">
            <div className="h-8 bg-secondary-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-secondary-200 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 bg-secondary-200 rounded-full mr-4"></div>
                      <div className="flex-1">
                        <div className="h-6 bg-secondary-200 rounded mb-2"></div>
                        <div className="h-4 bg-secondary-200 rounded w-3/4"></div>
                      </div>
                    </div>
                    <div className="h-4 bg-secondary-200 rounded mb-2"></div>
                    <div className="h-4 bg-secondary-200 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Verified Pandits
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Connect with experienced and verified pandits for authentic ceremonies
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400" />
              <input
                type="text"
                placeholder="Search pandits by name or specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Location Filter */}
            <div className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-secondary-500" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="flex-1 border border-secondary-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {locations.map(location => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            {/* Specialization Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-secondary-500" />
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="flex-1 border border-secondary-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {specializations.map(specialization => (
                  <option key={specialization} value={specialization}>
                    {specialization}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Additional Filters */}
          <div className="flex items-center justify-between mt-4">
            {/* Rating Filter */}
            <div className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-warning-500" />
              <span className="text-sm text-secondary-600">Min Rating:</span>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="border border-secondary-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value={0}>Any</option>
                <option value={4}>4+ Stars</option>
                <option value={4.5}>4.5+ Stars</option>
                <option value={4.8}>4.8+ Stars</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  viewMode === 'grid' 
                    ? 'bg-primary-100 text-primary-600' 
                    : 'text-secondary-500 hover:text-secondary-700'
                )}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  viewMode === 'list' 
                    ? 'bg-primary-100 text-primary-600' 
                    : 'text-secondary-500 hover:text-secondary-700'
                )}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pandits Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPandits.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                No pandits found
              </h3>
              <p className="text-secondary-600">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className={cn(
              'grid gap-6',
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            )}>
              {filteredPandits.map((pandit) => (
                <PanditCard 
                  key={pandit.id} 
                  pandit={pandit} 
                  variant={viewMode === 'list' ? 'list' : 'default'}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
} 