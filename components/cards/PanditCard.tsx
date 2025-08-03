'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Star, MapPin, Clock, Phone, MessageCircle, Calendar, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Pandit } from '@/types'

interface PanditCardProps {
  pandit: Pandit
  className?: string
  variant?: 'default' | 'list' | 'compact'
  showActions?: boolean
}

export default function PanditCard({ 
  pandit, 
  className, 
  variant = 'default',
  showActions = true 
}: PanditCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={cn(
          'h-4 w-4',
          i < Math.floor(rating) 
            ? 'fill-current text-warning-500' 
            : 'text-secondary-300'
        )}
      />
    ))
  }

  const getLanguageColor = (language: string) => {
    const colors = {
      'Hindi': 'bg-red-100 text-red-700',
      'Sanskrit': 'bg-orange-100 text-orange-700',
      'English': 'bg-blue-100 text-blue-700',
      'Gujarati': 'bg-green-100 text-green-700',
      'Marathi': 'bg-purple-100 text-purple-700',
      'Bengali': 'bg-yellow-100 text-yellow-700',
      'Tamil': 'bg-pink-100 text-pink-700',
      'Telugu': 'bg-indigo-100 text-indigo-700',
    }
    return colors[language as keyof typeof colors] || 'bg-secondary-100 text-secondary-700'
  }

  if (variant === 'list') {
    return (
      <div className={cn('card p-6', className)}>
        <div className="flex items-start space-x-4">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <Image
              src={pandit.avatar}
              alt={pandit.name}
              width={80}
              height={80}
              className="rounded-full object-cover"
            />
            {pandit.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-success-500 rounded-full p-1">
                <CheckCircle className="h-4 w-4 text-white" />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold text-secondary-900 mb-1">
                  {pandit.name}
                </h3>
                <div className="flex items-center space-x-2 text-sm text-secondary-600">
                  <MapPin className="h-4 w-4" />
                  <span>{pandit.location}</span>
                  <span>•</span>
                  <span>{pandit.experience} years experience</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-secondary-900">
                  ₹{pandit.baseDakshina.toLocaleString()}
                </div>
                <div className="text-sm text-secondary-500">starting</div>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-3">
              <div className="flex items-center space-x-1">
                {renderStars(pandit.rating)}
                <span className="text-sm font-medium text-secondary-700">
                  {pandit.rating}
                </span>
              </div>
              <span className="text-sm text-secondary-500">
                ({pandit.totalReviews} reviews)
              </span>
            </div>

            {/* Languages */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {pandit.languages.slice(0, 4).map((language) => (
                  <span
                    key={language}
                    className={cn(
                      'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
                      getLanguageColor(language)
                    )}
                  >
                    {language}
                  </span>
                ))}
                {pandit.languages.length > 4 && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary-100 text-secondary-600">
                    +{pandit.languages.length - 4} more
                  </span>
                )}
              </div>
            </div>

            {/* Bio */}
            <p className="text-sm text-secondary-600 mb-4 line-clamp-2">
              {pandit.bio}
            </p>

            {/* Actions */}
            {showActions && (
              <div className="flex items-center space-x-3">
                <Link
                  href={`/pandits/${pandit.id}`}
                  className="btn-outline text-sm px-4 py-2"
                >
                  View Profile
                </Link>
                <Link
                  href={`/pandits/${pandit.id}/book`}
                  className="btn-primary text-sm px-4 py-2"
                >
                  Book Now
                </Link>
                <button className="p-2 text-secondary-500 hover:text-primary-600 transition-colors duration-200">
                  <MessageCircle className="h-5 w-5" />
                </button>
                <button className="p-2 text-secondary-500 hover:text-primary-600 transition-colors duration-200">
                  <Phone className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'group relative overflow-hidden transition-all duration-300',
        'card-hover',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Image
                src={pandit.avatar}
                alt={pandit.name}
                width={60}
                height={60}
                className="rounded-full object-cover"
              />
              {pandit.isVerified && (
                <div className="absolute -bottom-1 -right-1 bg-success-500 rounded-full p-1">
                  <CheckCircle className="h-3 w-3 text-white" />
                </div>
              )}
            </div>
            <div>
              <h3 className="font-semibold text-secondary-900 group-hover:text-primary-600 transition-colors duration-200">
                {pandit.name}
              </h3>
              <div className="flex items-center space-x-1 text-sm text-secondary-600">
                <MapPin className="h-4 w-4" />
                <span>{pandit.location}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-secondary-900">
              ₹{pandit.baseDakshina.toLocaleString()}
            </div>
            <div className="text-sm text-secondary-500">starting</div>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center space-x-1">
            {renderStars(pandit.rating)}
            <span className="text-sm font-medium text-secondary-700">
              {pandit.rating}
            </span>
          </div>
          <span className="text-sm text-secondary-500">
            ({pandit.totalReviews} reviews)
          </span>
        </div>

        {/* Languages */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {pandit.languages.slice(0, 3).map((language) => (
              <span
                key={language}
                className={cn(
                  'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
                  getLanguageColor(language)
                )}
              >
                {language}
              </span>
            ))}
            {pandit.languages.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary-100 text-secondary-600">
                +{pandit.languages.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-secondary-600 line-clamp-2 mb-4">
          {pandit.bio}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-secondary-500 mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{pandit.experience} years exp.</span>
          </div>
          <div className="flex items-center space-x-1">
            <CheckCircle className="h-4 w-4 text-success-500" />
            <span>Verified</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      {showActions && (
        <div className="px-6 pb-6">
          <div className="flex items-center space-x-2">
            <Link
              href={`/pandits/${pandit.id}`}
              className="flex-1 btn-outline text-sm py-2"
            >
              View Profile
            </Link>
            <Link
              href={`/pandits/${pandit.id}/book`}
              className="flex-1 btn-primary text-sm py-2"
            >
              Book Now
            </Link>
          </div>
          
          <div className="flex items-center justify-center space-x-4 mt-3 pt-3 border-t border-secondary-200">
            <button className="flex items-center space-x-1 text-sm text-secondary-600 hover:text-primary-600 transition-colors duration-200">
              <MessageCircle className="h-4 w-4" />
              <span>Message</span>
            </button>
            <button className="flex items-center space-x-1 text-sm text-secondary-600 hover:text-primary-600 transition-colors duration-200">
              <Phone className="h-4 w-4" />
              <span>Call</span>
            </button>
            <button className="flex items-center space-x-1 text-sm text-secondary-600 hover:text-primary-600 transition-colors duration-200">
              <Calendar className="h-4 w-4" />
              <span>Schedule</span>
            </button>
          </div>
        </div>
      )}

      {/* Availability Badge */}
      {!pandit.isAvailable && (
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-error-100 text-error-700">
            Unavailable
          </span>
        </div>
      )}
    </div>
  )
} 