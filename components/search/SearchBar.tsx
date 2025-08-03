'use client'

import { useState } from 'react'
import { Search, Filter, Calendar, MapPin, Star, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SearchFilters {
  query: string
  pujaType: string
  language: string
  date: string
  location: string
  priceRange: [number, number]
  rating: number
}

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void
  className?: string
  variant?: 'compact' | 'expanded'
}

export default function SearchBar({ onSearch, className, variant = 'expanded' }: SearchBarProps) {
  const [isExpanded, setIsExpanded] = useState(variant === 'expanded')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    pujaType: '',
    language: '',
    date: '',
    location: '',
    priceRange: [0, 10000],
    rating: 0,
  })

  const pujaTypes = [
    'Satyanarayan Puja',
    'Havan',
    'Griha Pravesh',
    'Vastu Puja',
    'Marriage Ceremony',
    'Birthday Puja',
    'Anniversary Puja',
  ]

  const languages = [
    'Hindi',
    'Sanskrit',
    'English',
    'Gujarati',
    'Marathi',
    'Bengali',
    'Tamil',
    'Telugu',
  ]

  const handleSearch = () => {
    onSearch(filters)
  }

  const clearFilters = () => {
    setFilters({
      query: '',
      pujaType: '',
      language: '',
      date: '',
      location: '',
      priceRange: [0, 10000],
      rating: 0,
    })
  }

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== '' && value !== 0 && !Array.isArray(value) || 
    (Array.isArray(value) && value[0] !== 0 && value[1] !== 10000)
  )

  return (
    <div className={cn('w-full', className)}>
      {/* Main Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400" />
        <input
          type="text"
          placeholder="Search puja types or pandits..."
          value={filters.query}
          onChange={(e) => setFilters({ ...filters, query: e.target.value })}
          className="w-full pl-10 pr-20 py-3 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              'p-2 rounded-lg transition-colors duration-200',
              showFilters 
                ? 'bg-primary-100 text-primary-600' 
                : 'text-secondary-500 hover:text-secondary-700'
            )}
          >
            <Filter className="h-5 w-5" />
          </button>
          <button
            onClick={handleSearch}
            className="btn-primary px-4 py-2 text-sm"
          >
            Search
          </button>
        </div>
      </div>

      {/* Quick Filters */}
      {isExpanded && (
        <div className="mt-4 flex flex-wrap gap-2">
          {pujaTypes.slice(0, 4).map((type) => (
            <button
              key={type}
              onClick={() => setFilters({ ...filters, pujaType: type })}
              className={cn(
                'px-3 py-1 text-sm rounded-full border transition-colors duration-200',
                filters.pujaType === type
                  ? 'bg-primary-100 text-primary-700 border-primary-300'
                  : 'bg-white text-secondary-700 border-secondary-300 hover:border-primary-300'
              )}
            >
              {type}
            </button>
          ))}
          <button
            onClick={() => setShowFilters(true)}
            className="px-3 py-1 text-sm rounded-full border border-secondary-300 text-secondary-700 hover:border-primary-300 transition-colors duration-200"
          >
            More Filters
          </button>
        </div>
      )}

      {/* Advanced Filters */}
      {showFilters && (
        <div className="mt-6 p-6 bg-secondary-50 rounded-lg border border-secondary-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-secondary-900">Advanced Filters</h3>
            <button
              onClick={() => setShowFilters(false)}
              className="text-secondary-500 hover:text-secondary-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Puja Type */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Puja Type
              </label>
              <select
                value={filters.pujaType}
                onChange={(e) => setFilters({ ...filters, pujaType: e.target.value })}
                className="input-field"
              >
                <option value="">All Puja Types</option>
                {pujaTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Language */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Language
              </label>
              <select
                value={filters.language}
                onChange={(e) => setFilters({ ...filters, language: e.target.value })}
                className="input-field"
              >
                <option value="">All Languages</option>
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Preferred Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400" />
                <input
                  type="date"
                  value={filters.date}
                  onChange={(e) => setFilters({ ...filters, date: e.target.value })}
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-secondary-400" />
                <input
                  type="text"
                  placeholder="Enter location"
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="input-field pl-10"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Price Range (₹)
              </label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.priceRange[0]}
                  onChange={(e) => setFilters({ 
                    ...filters, 
                    priceRange: [parseInt(e.target.value) || 0, filters.priceRange[1]] 
                  })}
                  className="input-field"
                />
                <span className="flex items-center text-secondary-500">to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.priceRange[1]}
                  onChange={(e) => setFilters({ 
                    ...filters, 
                    priceRange: [filters.priceRange[0], parseInt(e.target.value) || 10000] 
                  })}
                  className="input-field"
                />
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Minimum Rating
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setFilters({ ...filters, rating: star })}
                    className={cn(
                      'p-1 rounded transition-colors duration-200',
                      filters.rating >= star
                        ? 'text-warning-500'
                        : 'text-secondary-300 hover:text-warning-400'
                    )}
                  >
                    <Star className={cn('h-5 w-5', filters.rating >= star ? 'fill-current' : '')} />
                  </button>
                ))}
                {filters.rating > 0 && (
                  <button
                    onClick={() => setFilters({ ...filters, rating: 0 })}
                    className="text-sm text-secondary-500 hover:text-secondary-700"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={clearFilters}
              className="text-sm text-secondary-600 hover:text-secondary-800 font-medium"
            >
              Clear all filters
            </button>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowFilters(false)}
                className="btn-outline"
              >
                Cancel
              </button>
              <button
                onClick={handleSearch}
                className="btn-primary"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.pujaType && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-700">
              Puja: {filters.pujaType}
              <button
                onClick={() => setFilters({ ...filters, pujaType: '' })}
                className="ml-2 text-primary-600 hover:text-primary-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {filters.language && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-secondary-100 text-secondary-700">
              Language: {filters.language}
              <button
                onClick={() => setFilters({ ...filters, language: '' })}
                className="ml-2 text-secondary-600 hover:text-secondary-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {filters.rating > 0 && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-warning-100 text-warning-700">
              Rating: {filters.rating}+ stars
              <button
                onClick={() => setFilters({ ...filters, rating: 0 })}
                className="ml-2 text-warning-600 hover:text-warning-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  )
} 