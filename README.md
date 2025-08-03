# Puja Booking Platform

A modern, SEO-friendly Next.js application for booking traditional puja services with verified pandits. Built with TypeScript, Chakra UI, React Query, and Zustand for optimal user experience and developer productivity.

## 🚀 Features

### Core Functionality
- **Puja Type Discovery**: Browse and search through various traditional ceremonies
- **Pandit Directory**: Connect with verified and experienced pandits
- **Booking System**: Easy date/time selection and booking management
- **User Authentication**: Secure login/signup with social options
- **Payment Integration**: Secure payment processing with escrow
- **Real-time Communication**: Chat and call features with pandits
- **Reviews & Ratings**: Transparent feedback system

### Technical Features
- **SEO Optimized**: Meta tags, structured data, and performance optimization
- **Responsive Design**: Mobile-first approach with Chakra UI
- **TypeScript**: Full type safety and better developer experience
- **Modern State Management**: React Query for server state, Zustand for client state
- **Performance**: Optimized images, lazy loading, and fast loading times
- **Accessibility**: WCAG compliant design patterns

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: Chakra UI
- **State Management**: 
  - React Query (TanStack Query) for server state
  - Zustand for client state
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **Notifications**: React Hot Toast
- **Date Handling**: date-fns
- **HTTP Client**: Axios

### Backend (Recommended)
- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis
- **Authentication**: JWT
- **API**: REST + GraphQL (optional)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd puja-booking-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Add your environment variables:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   DATABASE_URL=your_database_url
   NEXTAUTH_SECRET=your_auth_secret
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Homepage
│   └── login/             # Login page
├── components/            # Reusable components
│   ├── auth/             # Authentication components
│   ├── booking/          # Booking flow components
│   ├── cards/            # Card components
│   ├── layout/           # Layout components
│   └── search/           # Search components
├── lib/                  # Utility functions
│   ├── api.ts            # API client and endpoints
│   ├── hooks.ts          # React Query hooks
│   ├── store.ts          # Zustand stores
│   └── utils.ts          # Utility functions
├── types/                # TypeScript type definitions
├── backend/              # Backend API (NestJS)
├── public/               # Static assets
└── tailwind.config.js    # Tailwind configuration
```

## 🎨 Design System

### UI Library: Chakra UI
- **Accessible**: Built-in accessibility features
- **Themeable**: Custom theme with primary colors
- **Responsive**: Mobile-first responsive design
- **Components**: Rich component library

### Colors
- **Primary**: Orange-based palette for warmth and spirituality
- **Secondary**: Gray scale for text and backgrounds
- **Success**: Green for positive actions
- **Warning**: Yellow for alerts
- **Error**: Red for errors

### Typography
- **Font**: Inter (sans-serif) for modern readability
- **Weights**: 300, 400, 500, 600, 700
- **Scale**: Responsive typography with Chakra UI

## 📱 Responsive Design

The platform is built with a mobile-first approach:

- **Mobile**: < 768px - Optimized for touch interactions
- **Tablet**: 768px - 1024px - Balanced layout
- **Desktop**: > 1024px - Full feature set

## 🔍 SEO Features

- **Meta Tags**: Dynamic meta tags for each page
- **Structured Data**: JSON-LD for rich snippets
- **Open Graph**: Social media optimization
- **Performance**: Core Web Vitals optimization
- **Accessibility**: WCAG 2.1 AA compliance

## 🗄️ State Management

### Server State (React Query)
- **Data Fetching**: Automatic caching and background updates
- **Mutations**: Optimistic updates and error handling
- **Pagination**: Infinite scrolling and pagination
- **Real-time**: WebSocket integration for live updates

### Client State (Zustand)
- **Authentication**: User session and auth state
- **Booking Flow**: Selected puja, pandit, date/time
- **UI State**: Sidebar, notifications, search filters
- **Persistence**: Local storage for user preferences

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms
```bash
npm run build
npm start
```

## 📋 Component Library

### Layout Components
- `Header`: Navigation with search and user menu
- `Footer`: Links, social media, and newsletter signup

### Authentication
- `LoginForm`: Email/password and social login
- `SignupForm`: User registration
- `ForgotPassword`: Password reset flow

### Search & Discovery
- `SearchBar`: Advanced search with filters
- `PujaTypeCard`: Puja service cards
- `PanditCard`: Pandit profile cards

### Booking Flow
- `AvailabilityCalendar`: Date and time selection
- `BookingSummary`: Review and confirm booking
- `PaymentForm`: Secure payment processing

## 🎯 Key Pages

1. **Homepage** (`/`): Hero section, featured pujas, testimonials
2. **Login** (`/login`): User authentication
3. **Puja Types** (`/puja-types`): Browse all ceremonies
4. **Pandits** (`/pandits`): Directory of verified pandits
5. **Booking** (`/booking`): Complete booking flow
6. **Dashboard** (`/dashboard`): User dashboard

## 🔧 Development

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting
- **Husky**: Pre-commit hooks

### Testing
```bash
npm run test        # Run tests
npm run test:watch  # Watch mode
npm run test:coverage # Coverage report
```

### Linting
```bash
npm run lint        # Check for issues
npm run lint:fix    # Auto-fix issues
```

## 🗄️ Backend Integration

### API Structure
- **REST API**: Standard REST endpoints
- **GraphQL**: Optional GraphQL endpoint
- **WebSocket**: Real-time communication
- **Authentication**: JWT-based auth

### Database Schema
- **Users**: User profiles and authentication
- **Pandits**: Pandit profiles and availability
- **Puja Types**: Ceremony types and pricing
- **Bookings**: Booking management
- **Reviews**: Rating and review system
- **Messages**: Chat system

### Key Features
- **PostgreSQL**: ACID transactions for bookings
- **Redis**: Caching and session storage
- **Prisma**: Type-safe database operations
- **NestJS**: Scalable backend architecture

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team**: For the amazing framework
- **Chakra UI**: For the accessible component library
- **TanStack**: For React Query
- **Zustand**: For lightweight state management
- **Lucide**: For the beautiful icons

## 📞 Support

For support, email support@pujabooking.com or join our Slack channel.

---

Built with ❤️ for connecting people with authentic spiritual experiences. 