# GSH - Jewelry Selling Platform - Complete Setup Guide

## 🚀 Project Overview

GSH is a **full-stack e-commerce platform** for selling jewelry with modern React frontend and Node.js backend.

**Live Repository**: https://github.com/pradhyumnverma408-max/GSH

## 📦 Complete Feature List

### ✅ Backend Features
- **Express.js** REST API with full CRUD operations
- **MongoDB** database with Mongoose ODM
- **Authentication** - User login/register with JWT
- **Product Management** - Filter, search, pagination
- **Order Management** - Create and track orders
- **Payment Integration** - Stripe payment gateway
- **Error Handling** & validation middleware

### ✅ Frontend Features
- **React** with React Router for navigation
- **Redux** for state management (cart, auth)
- **Tailwind CSS** for beautiful UI
- **API Integration** - Axios with interceptors
- **Shopping Cart** - Add/remove/update items
- **User Authentication** - Login/Register
- **Digital Clock** with 21 time zones
- **Product Search & Filters** with pagination
- **Responsive Design** - Mobile, tablet, desktop

## 🔧 Installation & Setup

### Prerequisites
```bash
- Node.js v14+
- MongoDB (local or Atlas)
- npm or yarn
```

### Backend Setup

1. **Clone and Navigate**
```bash
git clone https://github.com/pradhyumnverma408-max/GSH.git
cd GSH/backend
```

2. **Install Dependencies**
```bash
npm install
```

3. **Configure Environment Variables**
```bash
cp ../.env.example .env
```

Edit `.env` and add:
```
MONGODB_URI=mongodb://localhost:27017/jewelry-store
JWT_SECRET=your_secret_key_here
PORT=5000
FRONTEND_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_your_key
NODE_ENV=development
```

4. **Start MongoDB** (if local)
```bash
mongod
```

5. **Run Backend**
```bash
npm run dev
```

**Backend running at**: `http://localhost:5000`

### Frontend Setup

1. **Navigate to Frontend**
```bash
cd ../frontend
```

2. **Install Dependencies**
```bash
npm install
```

3. **Create Environment File**
```bash
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

4. **Start Frontend**
```bash
npm start
```

**Frontend running at**: `http://localhost:3000`

## 📁 Project Structure

```
GSH/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema
│   │   ├── Product.js       # Product schema
│   │   └── Order.js         # Order schema
│   ├── routes/
│   │   ├── userRoutes.js    # Auth endpoints
│   │   ├── productRoutes.js # Product endpoints
│   │   ├── orderRoutes.js   # Order endpoints
│   │   └── paymentRoutes.js # Payment endpoints
│   ├── package.json
│   └── server.js            # Express server
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── Footer.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Products.js
│   │   │   ├── ProductDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Account.js
│   │   │   └── DigitalClock.js
│   │   ├── services/
│   │   │   └── api.js       # API service
│   │   ├── redux/
│   │   │   ├── store.js
│   │   │   ├── cartReducer.js
│   │   │   └── authReducer.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── README.md
├── .env.example
└── .gitignore
```

## 🔌 API Endpoints

### User Routes (`/api/users`)
```
POST   /register          - Register new user
POST   /login             - Login user
GET    /:id               - Get user profile
PUT    /:id               - Update user profile
```

### Product Routes (`/api/products`)
```
GET    /                  - Get all products (with filters)
GET    /:id               - Get single product
POST   /                  - Create product (Admin)
PUT    /:id               - Update product (Admin)
DELETE /:id               - Delete product (Admin)
```

### Order Routes (`/api/orders`)
```
POST   /                  - Create order
GET    /user/:userId      - Get user's orders
GET    /:id               - Get order by ID
PUT    /:id               - Update order status
```

### Payment Routes (`/api/payments`)
```
POST   /create-intent     - Create Stripe payment intent
POST   /confirm           - Confirm payment
```

## 🎯 Key Features Deep Dive

### 1. Authentication Flow
```
User Registration → Password Hash (bcrypt) → JWT Token → Save to localStorage
         ↓
User Login → Verify Password → Generate JWT → Store Token
         ↓
Protected Routes → Check Token → Allow/Redirect
```

### 2. Shopping Cart
```
Add Product → Redux Action → Update State → Calculate Total
Remove → Update Redux → Recalculate
Quantity Change → Update Redux → Recalculate
```

### 3. Product Search & Filter
```
Search String → Regex Query → Filter Results
Category Filter → Match field
Price Range → Min-Max query
Pagination → Skip & Limit
```

### 4. Order Management
```
Add to Cart → Checkout → Shipping Info → Payment Method
Payment Processing → Stripe Intent → Confirm Payment
Order Created → Save to DB → Email Notification
```

## 🕐 Digital Clock Feature

Access at: `/clock`

Features:
- Real-time updates every second
- 21 different time zones
- Interactive zone selection
- Add All / Clear All / Reset buttons
- Beautiful dark UI

Supported Zones:
- Asia: India, Tokyo, Shanghai, Bangkok, Singapore, Hong Kong, Dubai
- Americas: NYC, Chicago, LA, Toronto, Mexico, São Paulo
- Europe: London, Paris, Berlin, Moscow
- Africa: Cairo, Johannesburg
- Australia: Sydney

## 📝 API Usage Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Products with Filters
```bash
curl "http://localhost:5000/api/products?category=rings&material=gold&page=1&limit=12"
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "user": "user_id",
    "items": [...],
    "shippingAddress": {...},
    "paymentMethod": "credit_card",
    "subtotal": 50000
  }'
```

## 🛠️ Technology Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime |
| Express.js | Web framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Stripe | Payments |
| Cors | Cross-origin |
| Helmet | Security |
| Morgan | Logging |

### Frontend
| Technology | Purpose |
|-----------|---------|
| React | UI library |
| Redux | State management |
| Axios | HTTP client |
| Tailwind CSS | Styling |
| React Router | Navigation |
| React Icons | Icons |
| React Hot Toast | Notifications |

## 🚀 Deployment

### Backend (Heroku/Railway/Render)
```bash
# Build for production
npm install --production

# Set environment variables on hosting platform
# Deploy
```

### Frontend (Vercel/Netlify)
```bash
# Build
npm run build

# Deploy build folder
# Set REACT_APP_API_URL to production backend URL
```

## 📚 Database Schema

### User Schema
```
{
  name: String
  email: String (unique)
  password: String (hashed)
  phone: String
  address: Object
  role: String (user/admin)
  createdAt: Date
}
```

### Product Schema
```
{
  name: String
  description: String
  price: Number
  discountPrice: Number
  category: String
  material: String
  weight: Number
  stock: Number
  images: [String]
  rating: Number
  numReviews: Number
}
```

### Order Schema
```
{
  user: ObjectId
  items: [
    {
      product: ObjectId
      quantity: Number
      price: Number
    }
  ]
  shippingAddress: Object
  paymentMethod: String
  orderStatus: String (pending/processing/shipped/delivered)
  total: Number
  createdAt: Date
}
```

## 🔒 Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ CORS protection
- ✅ Helmet.js security headers
- ✅ Request validation
- ✅ Input sanitization
- ✅ Secure payment gateway

## 📞 Troubleshooting

### MongoDB Connection Error
```
Solution: Ensure MongoDB is running
Windows: net start MongoDB
Mac: brew services start mongodb-community
```

### CORS Error
```
Solution: Check FRONTEND_URL in .env matches your frontend
```

### Port Already in Use
```
Solution: Kill process or change port
Windows: netstat -ano | findstr :5000
Mac: lsof -ti:5000 | xargs kill -9
```

### Module Not Found
```
Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📖 Next Steps

1. **Add Mock Data** - Seed database with sample products
2. **Implement Admin Panel** - Manage products/orders
3. **Add Reviews & Ratings** - Customer feedback
4. **Email Notifications** - Order confirmations
5. **Image Upload** - AWS S3 integration
6. **Analytics Dashboard** - Sales tracking

## 📄 License

MIT License - Free to use

## 👨‍💻 Author

**Pradhyumn Verma** - [@pradhyumnverma408-max](https://github.com/pradhyumnverma408-max)

## 🎉 You're All Set!

Your Jewelry Selling Platform is ready to use. Start developing and customize it according to your needs!

**Happy Coding! 🚀💎**
