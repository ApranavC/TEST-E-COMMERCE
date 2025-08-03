'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Clock, Users, Star, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PujaType } from '@/types'

interface PujaTypeCardProps {
  puja: PujaType
  className?: string
  variant?: 'default' | 'featured' | 'compact'
}

export default function PujaTypeCard({ puja, className, variant = 'default' }: PujaTypeCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  return (
    <div
      className={cn(
        'group relative overflow-hidden transition-all duration-300',
        variant === 'featured' ? 'card-hover' : 'card',
        variant === 'compact' && 'p-4',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg">
        <Image
          src={puja.image}
          alt={puja.name}
          fill
          className={cn(
            'object-cover transition-transform duration-300',
            isHovered && 'scale-105'
          )}
        />
        {puja.isPopular && (
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-600 text-white">
              Popular
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className={cn('p-6', variant === 'compact' && 'p-4')}>
        {/* Header */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-secondary-900 mb-2 group-hover:text-primary-600 transition-colors duration-200">
            {puja.name}
          </h3>
          <p className="text-secondary-600 text-sm line-clamp-2">
            {puja.description}
          </p>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-4 text-sm text-secondary-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{formatDuration(puja.duration)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>Family Puja</span>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-current text-warning-500" />
            <span>4.8</span>
          </div>
        </div>

        {/* Benefits */}
        {variant !== 'compact' && puja.benefits && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-secondary-700 mb-2">Benefits:</h4>
            <div className="flex flex-wrap gap-1">
              {puja.benefits.slice(0, 3).map((benefit, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-success-100 text-success-700"
                >
                  {benefit}
                </span>
              ))}
              {puja.benefits.length > 3 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-secondary-100 text-secondary-600">
                  +{puja.benefits.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-secondary-900">
              ₹{puja.basePrice.toLocaleString()}
            </span>
            <span className="text-sm text-secondary-500 ml-1">starting</span>
          </div>
          
          <div className="flex space-x-2">
            <Link
              href={`/puja-types/${puja.id}`}
              className="btn-outline text-sm px-3 py-2"
            >
              Details
            </Link>
            <Link
              href={`/puja-types/${puja.id}/pandits`}
              className="btn-primary text-sm px-3 py-2 flex items-center space-x-1"
            >
              <span>Book Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Hover Overlay */}
      {variant === 'featured' && (
        <div
          className={cn(
            'absolute inset-0 bg-primary-600/90 flex items-center justify-center opacity-0 transition-opacity duration-300',
            isHovered && 'opacity-100'
          )}
        >
          <div className="text-center text-white">
            <h3 className="text-xl font-semibold mb-2">{puja.name}</h3>
            <p className="text-primary-100 mb-4 max-w-xs">
              {puja.description}
            </p>
            <Link
              href={`/puja-types/${puja.id}/pandits`}
              className="inline-flex items-center space-x-2 bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-primary-50 transition-colors duration-200"
            >
              <span>Find Pandits</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  )
} 