'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PujaTypeCard from '@/components/cards/PujaTypeCard'
import { PujaType } from '@/types'
import { Search, Filter, Grid, List } from 'lucide-react'
import { cn } from '@/lib/utils'

// Mock API data - replace with actual API calls
const allPujaTypes: PujaType[] = [
  {
    id: '1',
    name: 'Satyanarayan Puja',
    description: 'A sacred ceremony to invoke Lord Vishnu for peace, prosperity, and spiritual growth.',
    image: 'https://picsum.photos/400/300?random=1',
    duration: 120,
    basePrice: 2100,
    category: 'Vishnu Puja',
    isPopular: true,
    requirements: ['Ghee', 'Honey', 'Milk', 'Fruits'],
    benefits: ['Peace & Prosperity', 'Spiritual Growth', 'Family Harmony'],
  },
  {
    id: '2',
    name: 'Havan Ceremony',
    description: 'Sacred fire ritual for purification, success, and removing negative energies.',
    image: 'https://picsum.photos/400/300?random=2',
    duration: 90,
    basePrice: 1800,
    category: 'Fire Ritual',
    isPopular: true,
    requirements: ['Wood', 'Ghee', 'Herbs', 'Incense'],
    benefits: ['Purification', 'Success', 'Positive Energy'],
  },
  {
    id: '3',
    name: 'Griha Pravesh',
    description: 'House warming ceremony to bless your new home with positive energy.',
    image: 'https://picsum.photos/400/300?random=3',
    duration: 150,
    basePrice: 2500,
    category: 'House Ceremony',
    isPopular: false,
    requirements: ['Rice', 'Flowers', 'Coconut', 'Kumkum'],
    benefits: ['Home Blessing', 'Positive Energy', 'Family Protection'],
  },
  {
    id: '4',
    name: 'Vastu Puja',
    description: 'Architectural harmony ceremony to align your space with cosmic energies.',
    image: 'https://picsum.photos/400/300?random=4',
    duration: 180,
    basePrice: 3000,
    category: 'Architecture',
    isPopular: false,
    requirements: ['Vastu Items', 'Crystals', 'Metals', 'Herbs'],
    benefits: ['Harmony', 'Prosperity', 'Health'],
  },
  {
    id: '5',
    name: 'Marriage Ceremony',
    description: 'Traditional wedding rituals and ceremonies for the sacred union.',
    image: 'https://picsum.photos/400/300?random=8',
    duration: 240,
    basePrice: 5000,
    category: 'Marriage',
    isPopular: true,
    requirements: ['Mangal Sutra', 'Flowers', 'Sacred Thread', 'Holy Water'],
    benefits: ['Blessed Union', 'Family Bonding', 'Spiritual Connection'],
  },
  {
    id: '6',
    name: 'Birthday Puja',
    description: 'Special ceremony to celebrate and bless the birthday person.',
    image: 'https://picsum.photos/400/300?random=9',
    duration: 60,
    basePrice: 1500,
    category: 'Celebration',
    isPopular: false,
    requirements: ['Cake', 'Candles', 'Flowers', 'Incense'],
    benefits: ['Long Life', 'Good Health', 'Success'],
  },
  {
    id: '7',
    name: 'Anniversary Puja',
    description: 'Celebration of marital milestones with traditional blessings.',
    image: 'https://picsum.photos/400/300?random=10',
    duration: 90,
    basePrice: 2000,
    category: 'Celebration',
    isPopular: false,
    requirements: ['Flowers', 'Fruits', 'Sweets', 'Incense'],
    benefits: ['Stronger Bond', 'Harmony', 'Longevity'],
  },
  {
    id: '8',
    name: 'Corporate Puja',
    description: 'Business blessings and success ceremonies for organizations.',
    image: 'https://picsum.photos/400/300?random=11',
    duration: 120,
    basePrice: 3500,
    category: 'Business',
    isPopular: false,
    requirements: ['Business Items', 'Incense', 'Flowers', 'Fruits'],
    benefits: ['Business Success', 'Team Harmony', 'Financial Growth'],
  },
]

const categories = [
  'All',
  'Vishnu Puja',
  'Fire Ritual',
  'House Ceremony',
  'Architecture',
  'Marriage',
  'Celebration',
  'Business',
]

export default function PujaTypesPage() {
  const [pujas, setPujas] = useState<PujaType[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Simulate API call
  useEffect(() => {
    const fetchPujaTypes = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        setPujas(allPujaTypes)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching puja types:', error)
        setLoading(false)
      }
    }

    fetchPujaTypes()
  }, [])

  const filteredPujas = pujas.filter(puja => {
    const matchesSearch = puja.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         puja.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || puja.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="animate-pulse">
            <div className="h-8 bg-secondary-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-secondary-200 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-48 bg-secondary-200 rounded-t-lg"></div>
                  <div className="p-6">
                    <div className="h-6 bg-secondary-200 rounded mb-2"></div>
                    <div className="h-4 bg-secondary-200 rounded mb-4"></div>
                    <div className="h-4 bg-secondary-200 rounded w-3/4"></div>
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
              Puja Services
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Discover our comprehensive range of traditional ceremonies and rituals
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400" />
              <input
                type="text"
                placeholder="Search puja types..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-secondary-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-secondary-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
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

      {/* Puja Types Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPujas.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                No puja types found
              </h3>
              <p className="text-secondary-600">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className={cn(
              'grid gap-6',
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' 
                : 'grid-cols-1'
            )}>
              {filteredPujas.map((puja) => (
                <PujaTypeCard 
                  key={puja.id} 
                  puja={puja} 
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