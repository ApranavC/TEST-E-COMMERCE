import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import { ChakraProvider } from '@chakra-ui/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Puja Booking Platform - Connect with Pandits Online',
  description: 'Book authentic puja services with verified pandits. Satyanarayan, Havan, and more traditional ceremonies available online.',
  keywords: 'puja booking, pandit services, online puja, satyanarayan puja, havan ceremony',
  authors: [{ name: 'Puja Booking Platform' }],
  creator: 'Puja Booking Platform',
  publisher: 'Puja Booking Platform',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://puja-booking-platform.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Puja Booking Platform - Connect with Pandits Online',
    description: 'Book authentic puja services with verified pandits. Satyanarayan, Havan, and more traditional ceremonies available online.',
    url: 'https://puja-booking-platform.com',
    siteName: 'Puja Booking Platform',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Puja Booking Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Puja Booking Platform - Connect with Pandits Online',
    description: 'Book authentic puja services with verified pandits. Satyanarayan, Havan, and more traditional ceremonies available online.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#22c55e',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
} 