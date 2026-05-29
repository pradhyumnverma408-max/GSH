# GSH - Jewelry Selling Platform 💎

A modern e-commerce platform for selling jewelry with features like product browsing, shopping cart, secure checkout, and admin dashboard.

## Features

- 🛍️ **Product Catalog** - Browse and search jewelry items
- 🛒 **Shopping Cart** - Add/remove items, manage quantities
- 💳 **Secure Checkout** - Payment processing with Stripe/PayPal
- 👤 **User Accounts** - Registration, login, order history
- 📊 **Admin Dashboard** - Manage products, inventory, orders
- 📱 **Responsive Design** - Mobile-friendly interface
- 🔍 **Search & Filter** - Find jewelry by type, price, material

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Payment**: Stripe API

### Frontend
- **Framework**: React
- **Styling**: Tailwind CSS / Material-UI
- **State Management**: Redux or Context API
- **HTTP Client**: Axios

## Project Structure

```
GSH/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── App.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

4. Configure environment variables (see `.env.example`)

5. Run the application:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm start

   # Terminal 2 - Frontend
   cd frontend
   npm start
   ```

## Development Roadmap

- [ ] Backend API setup (CRUD operations)
- [ ] Authentication system (JWT)
- [ ] Product management
- [ ] Shopping cart functionality
- [ ] Payment integration
- [ ] User profile & order history
- [ ] Admin dashboard
- [ ] Search & filtering
- [ ] Deployment

## Contributing

Feel free to contribute! Please create a new branch for each feature.

## License

This project is open source and available under the MIT License.

---

**Author**: [pradhyumnverma408-max](https://github.com/pradhyumnverma408-max)
