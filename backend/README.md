# KISANGO Backend API

Backend API for the KISANGO platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
- MongoDB connection string
- JWT secret
- Cloudinary credentials

4. Seed the database:
```bash
npm run seed
```

5. Start the development server:
```bash
npm run dev
```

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
- `GET /jobs/:id/applications` - Get job applications
- `PATCH /jobs/:id/applications/:applicationId` - Update application status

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

## Default Admin Credentials

Username: `admin`  
Password: `Admin@123`

