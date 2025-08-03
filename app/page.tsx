'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import SearchBar from '@/components/search/SearchBar'
import PujaTypeCard from '@/components/cards/PujaTypeCard'
import PanditCard from '@/components/cards/PanditCard'
import { PujaType, Pandit } from '@/types'

// Mock data - replace with actual API calls
const featuredPujas: PujaType[] = [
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
]

const featuredPandits: Pandit[] = [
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
]

export default function HomePage() {
  const handleSearch = (filters: any) => {
    console.log('Search filters:', filters)
    // Implement search functionality
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Connect with{' '}
              <span className="text-primary-200">Verified Pandits</span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Book authentic puja services online. Traditional ceremonies performed by 
              experienced and verified pandits at your convenience.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <SearchBar onSearch={handleSearch} />
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">500+</div>
                <div className="text-primary-200">Verified Pandits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">50+</div>
                <div className="text-primary-200">Puja Types</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">10,000+</div>
                <div className="text-primary-200">Happy Families</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pujas */}
      <section className="py-16 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              Popular Puja Services
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Choose from our wide range of traditional ceremonies performed by experienced pandits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPujas.map((puja) => (
              <PujaTypeCard key={puja.id} puja={puja} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a
              href="/puja-types"
              className="btn-primary text-lg px-8 py-3"
            >
              View All Puja Types
            </a>
          </div>
        </div>
      </section>

      {/* Featured Pandits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              Top Verified Pandits
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Connect with experienced and verified pandits for authentic ceremonies
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPandits.map((pandit) => (
              <PanditCard key={pandit.id} pandit={pandit} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a
              href="/pandits"
              className="btn-primary text-lg px-8 py-3"
            >
              View All Pandits
            </a>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Simple steps to book your puja ceremony
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                Choose Puja Type
              </h3>
              <p className="text-secondary-600">
                Select from our wide range of traditional ceremonies
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                Select Pandit
              </h3>
              <p className="text-secondary-600">
                Choose from verified and experienced pandits
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                Book & Pay
              </h3>
              <p className="text-secondary-600">
                Secure payment and instant confirmation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              What Our Customers Say
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-warning-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-secondary-600 mb-4">
                "Excellent service! Pandit Rajesh performed our Satyanarayan Puja with great devotion. 
                The ceremony was beautiful and meaningful."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-semibold">S</span>
                </div>
                <div>
                  <div className="font-semibold text-secondary-900">Sunita Patel</div>
                  <div className="text-sm text-secondary-500">Mumbai</div>
                </div>
              </div>
            </div>
            
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-warning-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-secondary-600 mb-4">
                "Pandit Priya conducted our Griha Pravesh ceremony perfectly. 
                Her attention to detail and traditional approach was impressive."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-semibold">A</span>
                </div>
                <div>
                  <div className="font-semibold text-secondary-900">Amit Kumar</div>
                  <div className="text-sm text-secondary-500">Ahmedabad</div>
                </div>
              </div>
            </div>
            
            <div className="card p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-warning-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-secondary-600 mb-4">
                "The Havan ceremony was conducted with great reverence. 
                Pandit Amit's knowledge and dedication made it a memorable experience."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-semibold">R</span>
                </div>
                <div>
                  <div className="font-semibold text-secondary-900">Rajesh Sharma</div>
                  <div className="text-sm text-secondary-500">Kolkata</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
} 