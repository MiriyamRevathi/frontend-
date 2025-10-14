# FM-Dashboard - Finance Management Dashboard

A comprehensive full-stack finance management application built with React, Node.js, Express, and MongoDB.

## Features

### Frontend (React + Tailwind CSS + Recharts)
- **Authentication**: Login and Register pages with JWT-based authentication
- **Dashboard**: Overview of accounts, transactions, and financial analytics
- **Accounts Management**: Create, view, edit, and delete financial accounts
- **Transactions**: Track income, expenses, and transfers with filtering and search
- **Analytics**: Visual charts and insights for financial data analysis
- **Responsive Design**: Modern UI with Tailwind CSS

### Backend (Node.js + Express + MongoDB)
- **RESTful API**: Complete API endpoints for all features
- **Authentication**: JWT-based authentication with secure password hashing
- **Database Models**: User, Account, and Transaction models with Mongoose
- **Validation**: Input validation and error handling
- **Security**: CORS, authentication middleware, and data validation

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Recharts (for data visualization)
- Axios (for API calls)
- Context API (for state management)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation
- CORS for cross-origin requests

## Project Structure

```
FM-Dashboard/
├── backend/
│   ├── controllers/          # Route controllers
│   ├── middleware/           # Custom middleware (auth, validation)
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── config/              # Database configuration
│   ├── server.js            # Main server file
│   └── package.json         # Backend dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React Context for state management
│   │   ├── api/             # API service functions
│   │   ├── App.js           # Main App component
│   │   └── index.js         # Entry point
│   ├── public/              # Static files
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   └── package.json         # Frontend dependencies
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FM-Dashboard
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Configuration**

   **Backend (.env file in backend directory):**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/fm-dashboard
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=7d
   FRONTEND_URL=http://localhost:3000
   ```

   **Frontend (.env file in frontend directory):**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. **Database Setup**
   - Make sure MongoDB is running locally, or
   - Use MongoDB Atlas and update the MONGODB_URI in your .env file

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   # or for development with auto-reload
   npm run dev
   ```

2. **Start the Frontend Application**
   ```bash
   cd frontend
   npm start
   ```

3. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Accounts
- `GET /api/accounts` - Get all user accounts
- `GET /api/accounts/:id` - Get single account
- `POST /api/accounts` - Create new account
- `PUT /api/accounts/:id` - Update account
- `DELETE /api/accounts/:id` - Delete account
- `GET /api/accounts/summary` - Get account summary

### Transactions
- `GET /api/transactions` - Get all transactions (with filters)
- `GET /api/transactions/:id` - Get single transaction
- `POST /api/transactions` - Create new transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction
- `GET /api/transactions/analytics` - Get transaction analytics

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/change-password` - Change password
- `DELETE /api/users/account` - Delete user account
- `GET /api/users/dashboard-stats` - Get dashboard statistics

## Features in Detail

### Account Management
- Support for multiple account types (checking, savings, credit, investment, loan)
- Real-time balance tracking
- Account categorization and organization

### Transaction Tracking
- Income, expense, and transfer transactions
- Category-based organization
- Date filtering and search functionality
- Transaction tags and descriptions

### Analytics & Reporting
- Visual charts for income vs expenses
- Category-based spending analysis
- Monthly trends and patterns
- Financial health metrics

### Security Features
- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Protected API routes

## Development

### Available Scripts

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

**Frontend:**
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

### Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@fm-dashboard.com or create an issue in the repository.