# KISANGO Platform

India's First Agri & Labor Platform - A comprehensive platform connecting farmers, workers, and consumers.

## Project Structure

```
kisan-go-demo/
├── backend/          # Node.js + Express API
├── frontend/         # React + Vite Application
├── build-prompt-v3.md  # Complete development blueprint
└── README.md        # This file
```

## Quick Start

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
   - MongoDB connection string
   - JWT secret
   - Cloudinary credentials (optional for now)

5. Seed the database:
```bash
npm run seed
```

6. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## Default Admin Credentials

- **Username**: `admin`
- **Password**: `Admin@123`

## Implementation Status

### ✅ Phase 1: Foundation & Admin Core (COMPLETED)
- Backend API with all models and routes
- JWT authentication
- RBAC middleware
- Mock services (SMS, Email, KYC, Payment)
- Admin panel with full functionality:
  - Dashboard with metrics
  - Product management (approve/reject)
  - Order management
  - Job management
  - KYC management
  - Configuration management

### ✅ Phase 2: Consumer Experience (COMPLETED)
- Homepage with categories and featured products
- Product listing with filters
- Product detail page
- Shopping cart
- Order history
- Basic checkout flow

### ✅ Phase 3: Farmer & Worker Features (STRUCTURE READY)
- Placeholder pages created
- Backend APIs ready
- Ready for implementation

## API Endpoints

Base URL: `http://localhost:5000/api/v1`

### Authentication
- `POST /auth/send-otp` - Send OTP
- `POST /auth/verify-otp` - Verify OTP and login
- `POST /auth/admin/login` - Admin login

### Products
- `GET /products` - Get products (with filters)
- `GET /products/:id` - Get product by ID
- `POST /products` - Create product (Farmer, KYC required)
- `PATCH /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Orders
- `POST /orders` - Create order
- `GET /orders/my` - Get user's orders
- `GET /orders/:id` - Get order by ID

### Jobs
- `GET /jobs` - Get jobs (with filters)
- `GET /jobs/:id` - Get job by ID
- `POST /jobs` - Create job (Farmer, KYC required)
- `POST /jobs/:id/apply` - Apply for job (Worker, KYC required)

### Admin
- `GET /admin/dashboard` - Dashboard metrics
- `GET /admin/kyc` - Get KYC list
- `PATCH /admin/kyc/:id` - Update KYC status
- `PATCH /admin/products/:id/approve` - Approve product
- `PATCH /admin/products/:id/reject` - Reject product
- `PATCH /admin/orders/:id/status` - Update order status

### Config
- `GET /config` - Get public configuration
- `PATCH /config` - Update configuration (Admin)

## Technology Stack

### Backend
- Node.js v18+
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Cloudinary (for file uploads)
- Joi (validation)

### Frontend
- React 19
- Vite
- React Router v6
- Zustand (State Management)
- Tailwind CSS
- Fetch API

## Next Steps

1. **Configure MongoDB**: Update the MongoDB connection string in `backend/.env`
2. **Configure Cloudinary** (optional): Add Cloudinary credentials for image uploads
3. **Test Admin Panel**: Login as admin and explore the dashboard
4. **Seed Data**: Run `npm run seed` in backend to populate sample data
5. **Start Development**: Both servers should be running for full functionality

## Development Notes

- All mock services are enabled by default (SMS, Email, KYC, Payment)
- OTP default is `1234` in development mode
- Admin password is stored as plain text in seed (should be hashed in production)
- CORS is configured for `http://localhost:5173`

## Documentation

For complete development blueprint and specifications, see `build-prompt-v3.md`

