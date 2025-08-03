'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Users, Award, Shield, Heart, Star, Globe } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Puja Booking Platform
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
              Connecting families with authentic traditional ceremonies through verified pandits
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-secondary-600 mb-6">
                We believe that traditional ceremonies and rituals are an integral part of our cultural heritage. 
                Our mission is to make these sacred ceremonies accessible to everyone by connecting families 
                with experienced and verified pandits.
              </p>
              <p className="text-lg text-secondary-600 mb-6">
                Through our platform, we ensure that every ceremony is conducted with authenticity, 
                respect for traditions, and the highest standards of service quality.
              </p>
              <div className="flex items-center space-x-4">
                <Heart className="h-8 w-8 text-primary-600" />
                <span className="text-lg font-semibold text-secondary-900">
                  Preserving Traditions, Building Connections
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🕉️</div>
                  <p className="text-lg font-medium text-primary-800">
                    Sacred Traditions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center p-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                Authenticity
              </h3>
              <p className="text-secondary-600">
                We ensure all ceremonies are conducted with genuine traditional practices 
                and respect for cultural heritage.
              </p>
            </div>
            
            <div className="card text-center p-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                Quality
              </h3>
              <p className="text-secondary-600">
                Only verified and experienced pandits are part of our platform, 
                ensuring the highest standards of service.
              </p>
            </div>
            
            <div className="card text-center p-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                Community
              </h3>
              <p className="text-secondary-600">
                We build bridges between families and pandits, creating meaningful 
                connections that last beyond ceremonies.
              </p>
            </div>
            
            <div className="card text-center p-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                Accessibility
              </h3>
              <p className="text-secondary-600">
                Making traditional ceremonies accessible to everyone, regardless 
                of location or background.
              </p>
            </div>
            
            <div className="card text-center p-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                Excellence
              </h3>
              <p className="text-secondary-600">
                We strive for excellence in every interaction, ensuring every 
                ceremony is memorable and meaningful.
              </p>
            </div>
            
            <div className="card text-center p-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                Care
              </h3>
              <p className="text-secondary-600">
                We care deeply about preserving traditions and ensuring every 
                family's spiritual needs are met with compassion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📖</div>
                  <p className="text-lg font-medium text-secondary-800">
                    Our Story
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
                How It All Began
              </h2>
              <p className="text-lg text-secondary-600 mb-6">
                Founded in 2023, our platform was born from a simple observation: 
                families were struggling to find authentic, reliable pandits for their 
                important ceremonies.
              </p>
              <p className="text-lg text-secondary-600 mb-6">
                We recognized that in our fast-paced digital world, traditional 
                ceremonies were becoming harder to access, yet they remain crucial 
                for maintaining our cultural connections and spiritual well-being.
              </p>
              <p className="text-lg text-secondary-600">
                Today, we're proud to have connected thousands of families with 
                verified pandits, helping preserve traditions while making them 
                accessible to the modern world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-primary-100">
              Numbers that tell our story
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-200">Verified Pandits</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-primary-200">Happy Families</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-primary-200">Puja Types</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">4.8</div>
              <div className="text-primary-200">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Our Team
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Dedicated professionals committed to preserving traditions and serving our community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center p-6">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">R</span>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                Rajesh Kumar
              </h3>
              <p className="text-secondary-600 mb-4">Founder & CEO</p>
              <p className="text-sm text-secondary-500">
                Passionate about preserving cultural traditions and making them accessible to everyone.
              </p>
            </div>
            
            <div className="card text-center p-6">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">P</span>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                Priya Sharma
              </h3>
              <p className="text-secondary-600 mb-4">Head of Operations</p>
              <p className="text-sm text-secondary-500">
                Ensures smooth operations and maintains quality standards across all services.
              </p>
            </div>
            
            <div className="card text-center p-6">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-600">A</span>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                Amit Patel
              </h3>
              <p className="text-secondary-600 mb-4">Technology Lead</p>
              <p className="text-sm text-secondary-500">
                Builds innovative solutions to connect families with authentic traditional services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
} 