import { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import LoginForm from '@/components/auth/LoginForm'

export const metadata: Metadata = {
  title: 'Login - Puja Booking Platform',
  description: 'Sign in to your Puja Booking Platform account to book puja services and manage your bookings.',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-secondary-50">
      <Header />
      
      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-xl font-bold text-secondary-900">PujaBooking</span>
            </Link>
            <h1 className="text-2xl font-bold text-secondary-900">
              Welcome back
            </h1>
            <p className="text-secondary-600 mt-2">
              Sign in to your account to continue
            </p>
          </div>
          
          <LoginForm />
          
          <div className="mt-8 text-center">
            <p className="text-sm text-secondary-600">
              Don't have an account?{' '}
              <Link
                href="/signup"
                className="font-medium text-primary-600 hover:text-primary-700"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
} 