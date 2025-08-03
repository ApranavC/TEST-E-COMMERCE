# Backend API - Puja Booking Platform

This directory contains the backend API implementation using NestJS, PostgreSQL, and Redis.

## 🛠️ Tech Stack

### Core Framework
- **NestJS**: Opinionated Node.js framework with TypeScript support
- **TypeScript**: Full type safety and better developer experience
- **Node.js**: Runtime environment

### Database & ORM
- **PostgreSQL**: Primary database for ACID transactions
- **Prisma**: Type-safe database client and migrations
- **Redis**: Caching and session storage

### API & Communication
- **REST API**: Standard REST endpoints
- **GraphQL**: Optional GraphQL endpoint with Apollo Server
- **WebSocket**: Real-time communication for chat

### Authentication & Security
- **JWT**: JSON Web Tokens for authentication
- **bcrypt**: Password hashing
- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing

## 📁 Project Structure

```
backend/
├── src/
│   ├── auth/                 # Authentication module
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── guards/
│   │   ├── strategies/
│   │   └── dto/
│   ├── users/               # User management
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   ├── users.module.ts
│   │   └── entities/
│   ├── pandits/            # Pandit management
│   │   ├── pandits.controller.ts
│   │   ├── pandits.service.ts
│   │   ├── pandits.module.ts
│   │   └── entities/
│   ├── puja-types/         # Puja type management
│   │   ├── puja-types.controller.ts
│   │   ├── puja-types.service.ts
│   │   ├── puja-types.module.ts
│   │   └── entities/
│   ├── bookings/           # Booking management
│   │   ├── bookings.controller.ts
│   │   ├── bookings.service.ts
│   │   ├── bookings.module.ts
│   │   └── entities/
│   ├── reviews/            # Review system
│   │   ├── reviews.controller.ts
│   │   ├── reviews.service.ts
│   │   ├── reviews.module.ts
│   │   └── entities/
│   ├── messages/           # Chat system
│   │   ├── messages.controller.ts
│   │   ├── messages.service.ts
│   │   ├── messages.module.ts
│   │   └── entities/
│   ├── search/             # Search functionality
│   │   ├── search.controller.ts
│   │   ├── search.service.ts
│   │   └── search.module.ts
│   ├── common/             # Shared utilities
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── pipes/
│   ├── config/             # Configuration
│   │   ├── database.config.ts
│   │   ├── redis.config.ts
│   │   └── app.config.ts
│   └── main.ts             # Application entry point
├── prisma/                 # Database schema and migrations
│   ├── schema.prisma
│   └── migrations/
├── test/                   # Test files
├── docker/                 # Docker configuration
├── package.json
├── nest-cli.json
├── tsconfig.json
└── .env.example
```

## 🗄️ Database Schema

### Core Entities

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  role USER_ROLE DEFAULT 'user',
  avatar_url VARCHAR(500),
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Pandits table
CREATE TABLE pandits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  languages TEXT[] NOT NULL,
  specializations TEXT[] NOT NULL,
  experience_years INTEGER NOT NULL,
  base_dakshina DECIMAL(10,2) NOT NULL,
  location VARCHAR(255) NOT NULL,
  bio TEXT,
  is_available BOOLEAN DEFAULT true,
  is_verified BOOLEAN DEFAULT false,
  rating DECIMAL(3,2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Puja types table
CREATE TABLE puja_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url VARCHAR(500),
  duration_minutes INTEGER NOT NULL,
  base_price DECIMAL(10,2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  requirements TEXT[],
  benefits TEXT[],
  is_popular BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Bookings table
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  pandit_id UUID REFERENCES pandits(id),
  puja_type_id UUID REFERENCES puja_types(id),
  scheduled_date DATE NOT NULL,
  scheduled_time TIME NOT NULL,
  status BOOKING_STATUS DEFAULT 'pending',
  dakshina DECIMAL(10,2) NOT NULL,
  special_requirements TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Reviews table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id),
  user_id UUID REFERENCES users(id),
  pandit_id UUID REFERENCES pandits(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Messages table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES users(id),
  receiver_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  message_type MESSAGE_TYPE DEFAULT 'text',
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Time slots table
CREATE TABLE time_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pandit_id UUID REFERENCES pandits(id),
  date DATE NOT NULL,
  time TIME NOT NULL,
  is_available BOOLEAN DEFAULT true,
  is_booked BOOLEAN DEFAULT false,
  booking_id UUID REFERENCES bookings(id),
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Docker (optional)

### Installation

1. **Clone and install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Configure your `.env` file:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/puja_booking"
   
   # Redis
   REDIS_URL="redis://localhost:6379"
   
   # JWT
   JWT_SECRET="your-super-secret-jwt-key"
   JWT_EXPIRES_IN="7d"
   
   # App
   PORT=3001
   NODE_ENV=development
   
   # External APIs
   PAYMENT_GATEWAY_KEY="your-payment-gateway-key"
   SMS_API_KEY="your-sms-api-key"
   ```

3. **Set up database**
   ```bash
   # Install Prisma CLI
   npm install -g prisma
   
   # Generate Prisma client
   npx prisma generate
   
   # Run migrations
   npx prisma migrate dev
   
   # Seed database (optional)
   npx prisma db seed
   ```

4. **Start Redis**
   ```bash
   # Using Docker
   docker run -d -p 6379:6379 redis:alpine
   
   # Or install locally
   brew install redis  # macOS
   sudo apt-get install redis-server  # Ubuntu
   ```

5. **Start the development server**
   ```bash
   npm run start:dev
   ```

## 📋 API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Refresh token

### Users
- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update user profile
- `GET /users/:id` - Get user by ID

### Pandits
- `GET /pandits` - List all pandits
- `GET /pandits/:id` - Get pandit details
- `GET /pandits/:id/availability` - Get pandit availability
- `GET /pandits/:id/reviews` - Get pandit reviews

### Puja Types
- `GET /puja-types` - List all puja types
- `GET /puja-types/:id` - Get puja type details

### Bookings
- `GET /bookings` - List user bookings
- `POST /bookings` - Create new booking
- `GET /bookings/:id` - Get booking details
- `PUT /bookings/:id` - Update booking
- `POST /bookings/:id/cancel` - Cancel booking

### Reviews
- `GET /reviews` - List reviews
- `POST /reviews` - Create review

### Search
- `GET /search` - Global search
- `GET /search/pandits` - Search pandits
- `GET /search/puja-types` - Search puja types

## 🔧 Development

### Code Style
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting
- **Husky**: Pre-commit hooks

### Testing
```bash
npm run test              # Unit tests
npm run test:e2e          # End-to-end tests
npm run test:cov          # Coverage report
```

### Database Management
```bash
npx prisma studio         # Open Prisma Studio
npx prisma migrate dev    # Create and apply migration
npx prisma migrate reset  # Reset database
npx prisma db seed        # Seed database
```

### Docker Setup
```bash
# Build and run with Docker Compose
docker-compose up -d

# Or build individually
docker build -t puja-booking-backend .
docker run -p 3001:3001 puja-booking-backend
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcrypt for password security
- **Input Validation**: Zod schema validation
- **Rate Limiting**: Redis-based rate limiting
- **CORS**: Configured for frontend domain
- **Helmet**: Security headers
- **SQL Injection Protection**: Prisma ORM

## 📊 Performance Optimizations

- **Redis Caching**: Session and data caching
- **Database Indexing**: Optimized queries
- **Connection Pooling**: Database connection management
- **Compression**: Response compression
- **Pagination**: Efficient data loading

## 🚀 Deployment

### Environment Variables
```env
# Production
NODE_ENV=production
PORT=3001
DATABASE_URL="postgresql://..."
REDIS_URL="redis://..."
JWT_SECRET="..."
```

### Docker Deployment
```bash
# Build production image
docker build -t puja-booking-backend:prod .

# Run with environment variables
docker run -d \
  -p 3001:3001 \
  -e DATABASE_URL="..." \
  -e REDIS_URL="..." \
  -e JWT_SECRET="..." \
  puja-booking-backend:prod
```

### Cloud Deployment
- **Vercel**: Serverless deployment
- **Railway**: Easy deployment with PostgreSQL
- **Heroku**: Traditional hosting
- **AWS**: EC2 with RDS and ElastiCache

## 📈 Monitoring & Logging

- **Winston**: Structured logging
- **Health Checks**: `/health` endpoint
- **Error Tracking**: Sentry integration
- **Performance Monitoring**: New Relic or DataDog

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

---

Built with ❤️ using NestJS, PostgreSQL, and Redis. 