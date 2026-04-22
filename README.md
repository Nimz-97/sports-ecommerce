# Sports E-Commerce (MERN Stack)

A beginner-friendly full-stack e-commerce website for sports items like shoes, jerseys, balls, and fitness equipment.

## Tech Stack

- Frontend: React, React Router, Axios, Bootstrap
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT

## Features

### User Features
- Register and login with JWT authentication
- Browse products by category
- Search and filter products
- View product details
- Add and remove items from cart
- Checkout (basic flow, no payment integration)
- View order history

### Admin Features
- Admin login
- Add, edit, delete products
- Manage stock quantity
- View all orders

## Project Structure

```
e-commerce/
  backend/
    seed/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/
  frontend/
    public/
    src/
      components/
      context/
      pages/
      services/
```

## Backend Setup

1. Go to backend folder:
   - `cd backend`
2. Install dependencies:
   - `npm install`
3. Create env file:
   - copy `backend/.env.example` to `backend/.env`
4. Make sure MongoDB is running.
5. Seed sample data (optional but recommended):
   - `npm run seed`
6. Start backend:
   - `npm run dev`

Backend runs on: `http://localhost:5000`

### Seeded Admin Credentials
- Email: `admin@sportsstore.com`
- Password: `Admin@123`

## Frontend Setup

1. Open a new terminal and go to frontend folder:
   - `cd frontend`
2. Install dependencies:
   - `npm install`
3. Create env file:
   - copy `frontend/.env.example` to `frontend/.env`
4. Start frontend:
   - `npm start`

Frontend runs on: `http://localhost:3000`

## LAN Testing (Same Wi-Fi / Network)

Use this when opening the app from another phone/laptop on your local network.

1. Find your PC IPv4 (Windows):
   - Run: `ipconfig`
2. In `backend/.env`, add:
   - `HOST=0.0.0.0`
3. In `frontend/.env`, add:
   - `HOST=0.0.0.0`
   - `PORT=3000`
   - `REACT_APP_API_BASE_URL=http://YOUR_PC_IPV4:5000/api`
4. Start backend and frontend again.
5. Open from another device:
   - `http://YOUR_PC_IPV4:3000`

If it does not open, allow Node.js through Windows Firewall for private networks.

## Main API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

### Products
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)

### Cart
- `GET /api/cart`
- `POST /api/cart`
- `DELETE /api/cart/:productId`

### Orders
- `POST /api/orders/checkout`
- `GET /api/orders/my-orders`
- `GET /api/admin/orders` (admin)

## Notes

- This version includes basic validation and centralized error handling.
- Product images are URL-based for simplicity.
- Payment gateway can be added later to extend checkout.
