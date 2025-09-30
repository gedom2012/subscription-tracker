# SubDub - Subscription Tracker

A comprehensive subscription management system built with Node.js, Express, and MongoDB. This project serves as an introductory learning platform for modern web development technologies, featuring automated email reminders, secure authentication, and workflow automation.

## 🎯 Project Overview

SubDub is a full-stack subscription tracking application that helps users manage their recurring subscriptions with automated renewal reminders. The project demonstrates modern backend development practices including RESTful API design, database modeling, authentication, middleware implementation, and workflow automation.

### Key Features

- **User Authentication & Authorization**: Secure JWT-based authentication system
- **Subscription Management**: CRUD operations for subscription tracking
- **Automated Email Reminders**: Workflow-based notification system with multiple reminder intervals
- **Security**: Rate limiting and request protection with Arcjet
- **Data Validation**: Comprehensive input validation and sanitization
- **Error Handling**: Centralized error management with custom middleware

## 🛠 Technology Stack

### Backend Technologies

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js 4.21.2
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Password Hashing**: bcryptjs
- **Email Service**: Nodemailer
- **Workflow Automation**: Upstash Workflow
- **Security**: Arcjet (rate limiting & protection)
- **Date Handling**: Day.js
- **Environment Management**: dotenv

### Development Tools

- **Linting**: ESLint 9.35.0
- **Development Server**: Nodemon
- **Code Quality**: Modern ES6+ syntax with strict linting rules

## 📁 Project Structure

```
subscription-tracker/
├── app.js                      # Application entry point
├── package.json               # Dependencies and scripts
├── eslint.config.js          # ESLint configuration
├── .env.development.local    # Environment variables (development)
├── .env.production.local     # Environment variables (production)
├── .gitignore               # Git ignore rules
│
├── config/                  # Configuration files
│   ├── env.js              # Environment variable exports
│   ├── arcjet.js           # Arcjet security configuration
│   ├── nodemailer.js       # Email service configuration
│   └── upstash.js          # Upstash workflow client setup
│
├── controllers/            # Business logic controllers
│   ├── auth.controller.js     # Authentication logic
│   ├── user.controller.js     # User management
│   ├── subscription.controller.js  # Subscription CRUD operations
│   └── workflow.controller.js     # Automated workflow handlers
│
├── database/              # Database configuration
│   └── mongodb.js         # MongoDB connection setup
│
├── middlewares/           # Custom middleware functions
│   ├── auth.middleware.js    # JWT authentication middleware
│   ├── arcjet.middleware.js  # Security middleware
│   └── error.middleware.js   # Global error handler
│
├── models/               # Database schemas
│   ├── user.model.js        # User data model
│   └── subscription.model.js # Subscription data model
│
├── routes/              # API route definitions
│   ├── auth.routes.js      # Authentication endpoints
│   ├── user.routes.js      # User management endpoints
│   ├── subscription.routes.js # Subscription CRUD endpoints
│   └── workflow.routes.js     # Workflow trigger endpoints
│
└── utils/              # Utility functions
    └── email-template.js  # Email template generator
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account or local MongoDB installation
- Email service credentials (Gmail, SendGrid, etc.)
- Upstash account for workflow automation
- Arcjet account for security features

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd subscription-tracker
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   Create `.env.development.local` file in the root directory:

   ```env
   # Server Configuration
   PORT=5500
   SERVER_URL=http://localhost:5500
   NODE_ENV=development

   # Database
   DB_URI=mongodb+srv://username:password@cluster.mongodb.net/subdub

   # JWT Authentication
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRES_IN=1d

   # Arcjet Security
   ARCJET_KEY=your-arcjet-api-key
   ARCJET_ENV=development

   # Upstash Workflow
   QSTASH_URL=https://qstash.upstash.io
   QSTASH_TOKEN=your-qstash-token
   QSTASH_CURRENT_SIGNING_KEY=your-current-signing-key
   QSTASH_NEXT_SIGNING_KEY=your-next-signing-key

   # Email Service
   EMAIL_PASSWORD=your-email-app-password
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

   The server will start at `http://localhost:5500`

## 📊 Database Schema

### User Model

```javascript
{
  name: String (3-50 chars, required),
  email: String (unique, validated, required),
  password: String (8-100 chars, hashed, required),
  timestamps: true
}
```

### Subscription Model

```javascript
{
  name: String (3-100 chars, required),
  price: Number (min: 0, required),
  currency: Enum ['USD', 'EUR', 'GBP'],
  frequency: Enum ['daily', 'weekly', 'monthly', 'yearly'],
  category: Enum ['sports', 'news', 'technology'],
  paymentMethod: Enum ['credit card', 'paypal', 'bank transfer'],
  status: Enum ['active', 'cancelled', 'expired'],
  startDate: Date (required, past validation),
  renewalDate: Date (auto-calculated),
  user: ObjectId (ref: User, indexed),
  timestamps: true
}
```

## 🔌 API Endpoints

### Authentication

- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout

### Users

- `GET /api/v1/users/:id` - Get user profile
- `PUT /api/v1/users/:id` - Update user profile
- `DELETE /api/v1/users/:id` - Delete user account

### Subscriptions

- `POST /api/v1/subscriptions` - Create new subscription
- `GET /api/v1/subscriptions/user/:id` - Get user's subscriptions
- `GET /api/v1/subscriptions/:id` - Get specific subscription
- `PUT /api/v1/subscriptions/:id` - Update subscription
- `DELETE /api/v1/subscriptions/:id` - Delete subscription

### Workflows

- `POST /api/v1/workflows/subscription/reminder` - Trigger reminder workflow

## ⚙️ Key Features Deep Dive

### 1. Authentication System

- **JWT-based authentication** with secure token generation
- **Password hashing** using bcryptjs with salt rounds
- **Protected routes** with authentication middleware
- **Cookie-based token storage** for enhanced security

### 2. Subscription Management

- **Comprehensive validation** for all subscription fields
- **Automatic renewal date calculation** based on frequency
- **Category-based organization** with predefined categories
- **Multi-currency support** (USD, EUR, GBP)

### 3. Automated Reminder System

- **Workflow-based notifications** using Upstash Workflow
- **Multiple reminder intervals**: 7, 5, 2, and 1 days before renewal
- **Rich HTML email templates** with subscription details
- **Smart scheduling** with date validation and workflow management

### 4. Security Features

- **Rate limiting** and DDoS protection via Arcjet
- **Input validation** and sanitization
- **CORS configuration** for cross-origin requests
- **Environment-based configuration** for different deployment stages

### 5. Error Handling

- **Centralized error middleware** for consistent error responses
- **Custom error classes** with appropriate HTTP status codes
- **Validation error formatting** for user-friendly messages
- **Development vs production error details**

## 🧪 Development Practices

### Code Quality

- **ESLint configuration** with modern JavaScript standards
- **Modular architecture** with separation of concerns
- **Consistent naming conventions** and file organization
- **Environment-specific configurations**

### Database Best Practices

- **Schema validation** with Mongoose
- **Indexing** for performance optimization
- **Pre-save hooks** for data processing
- **Population** for related data fetching

### Security Best Practices

- **Environment variable management** for sensitive data
- **Password hashing** before database storage
- **JWT token expiration** and secure generation
- **Input validation** and sanitization

## 🚀 Deployment

### Environment Setup

1. Create production environment file `.env.production.local`
2. Update database URI to production MongoDB instance
3. Configure production email service credentials
4. Set up production Upstash and Arcjet accounts

### Production Considerations

- Use process managers like PM2 for Node.js applications
- Implement proper logging and monitoring
- Set up SSL certificates for HTTPS
- Configure reverse proxy (Nginx) for better performance
- Implement database backups and monitoring

## 🤝 Contributing

This project follows standard software engineering practices:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Follow the existing code style** and linting rules
4. **Write meaningful commit messages**
5. **Test your changes** thoroughly
6. **Submit a pull request** with detailed description

## 📚 Learning Objectives

This project demonstrates proficiency in:

- **Backend API Development** with Express.js
- **Database Design** and MongoDB integration
- **Authentication & Authorization** implementation
- **Workflow Automation** and background job processing
- **Email Service Integration** and template generation
- **Security Best Practices** and middleware implementation
- **Error Handling** and validation strategies
- **Modern JavaScript** (ES6+) and Node.js patterns
- **Environment Configuration** and deployment practices
- **Code Organization** and architectural patterns

## 📄 License

This project is created for educational purposes and learning modern web development technologies.

## 🔗 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose ODM](https://mongoosejs.com/)
- [JWT.io](https://jwt.io/)
- [Upstash Workflow](https://upstash.com/docs/workflow)
- [Arcjet Security](https://arcjet.com/docs)

---

**Note**: This is an educational project designed to demonstrate modern backend development practices and technologies. It serves as a comprehensive example of building a full-featured Node.js application with proper architecture, security, and automation features.
