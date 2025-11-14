# KISANGO Platform - Development Blueprint v3.0

## 📋 Document Overview

This document provides a **phased development approach** with **separate UI and Backend prompts** for building the KISANGO platform. Each phase delivers demonstrable value to the client.

---

## 🎯 Project Identity

**Name**: KISANGO  
**Tagline**: "India's First Agri & Labor Platform"  
**Architecture**: Single Web App (Admin + User) + Backend API

### Brand Colors

- Primary Green: `#4CAF50`
- Accent Gold: `#FFC107`
- Dark: `#333333`
- White: `#FFFFFF`

### Core User Roles

- **Consumer**: Shop groceries and produce
- **Farmer**: Sell produce, hire workers
- **Worker**: Find and apply for jobs
- **Admin**: Platform management and oversight

---

## 🏗️ Architecture Overview

### Two-Server Architecture

```
Frontend Application (React + Vite)     →  Port 5173
├── Public Pages (Consumer)
├── Farmer Dashboard
├── Worker Dashboard
└── Admin Panel (Protected Routes)

Backend API (Node.js + Express)         →  Port 5000
├── RESTful APIs
├── JWT Authentication
├── MongoDB Database
└── Cloudinary Integration
```

### Technology Stack

#### Frontend

- **Framework**: React 18 with vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Redux
- **HTTP Client**: fetch [native node-fetch]
- **i18n**: i18next (English, Marathi, Hindi)
- **Design**: Mobile-first, responsive (Blinkit-inspired)

#### Backend

- **Runtime**: Node.js v18+
- **Framework**: Express.js
- **Database**: MongoDB + mongoose [using MongoDB atlas for managing/ viewing database]
- **Authentication**: JWT (Access Token)
- **File Upload**: Multer + Cloudinary
- **Validation**: Joi
- **Notifications**: Mock SMS/Email (extensible)

---

## 📁 Project Structure

```
kisango/
├── frontend/                       # Single React application
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── public/            # Public pages
│   │   │   ├── consumer/          # Consumer pages
│   │   │   ├── farmer/            # Farmer pages
│   │   │   ├── worker/            # Worker pages
│   │   │   └── admin/             # Admin pages
│   │   ├── components/
│   │   │   ├── common/            # Shared components
│   │   │   ├── layouts/           # Layout components
│   │   │   └── ui/                # Reusable UI components
│   │   ├── services/
│   │   │   ├── api.js             # Axios instance
│   │   │   ├── auth.service.js
│   │   │   ├── product.service.js
│   │   │   ├── order.service.js
│   │   │   └── job.service.js
│   │   ├── store/                 # Zustand stores
│   │   │   ├── authStore.js
│   │   │   ├── cartStore.js
│   │   │   └── configStore.js
│   │   ├── hooks/                 # Custom React hooks
│   │   ├── utils/                 # Utility functions
│   │   ├── config/                # Frontend config
│   │   │   └── constants.js
│   │   ├── styles/                # Global styles
│   │   ├── assets/                # Images, icons
│   │   ├── routes/
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── AdminRoute.jsx
│   │   │   └── routes.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
│
├── backend/                        # Node.js API
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js        # MongoDB connection
│   │   │   ├── cloudinary.js      # Cloudinary setup
│   │   │   ├── jwt.js             # JWT config
│   │   │   └── app.config.js      # App-wide configuration
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Order.js
│   │   │   ├── Job.js
│   │   │   ├── KYC.js
│   │   │   └── Config.js          # Platform configuration model
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── user.controller.js
│   │   │   ├── product.controller.js
│   │   │   ├── order.controller.js
│   │   │   ├── job.controller.js
│   │   │   ├── admin.controller.js
│   │   │   └── config.controller.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── user.routes.js
│   │   │   ├── product.routes.js
│   │   │   ├── order.routes.js
│   │   │   ├── job.routes.js
│   │   │   ├── admin.routes.js
│   │   │   └── config.routes.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js     # JWT verification
│   │   │   ├── rbac.middleware.js     # Role-based access control
│   │   │   ├── upload.middleware.js   # File upload handling
│   │   │   ├── validation.middleware.js
│   │   │   └── error.middleware.js
│   │   ├── services/
│   │   │   ├── sms.service.js         # Mock SMS (extensible)
│   │   │   ├── email.service.js       # Mock Email (extensible)
│   │   │   ├── kyc.service.js         # Mock KYC (extensible)
│   │   │   ├── payment.service.js     # Mock Payment (extensible)
│   │   │   └── notification.service.js
│   │   ├── utils/
│   │   │   ├── logger.js
│   │   │   ├── validators.js
│   │   │   └── helpers.js
│   │   ├── seeders/
│   │   │   ├── admin.seeder.js
│   │   │   ├── product.seeder.js
│   │   │   └── config.seeder.js
│   │   ├── app.js                     # Express app setup
│   │   └── server.js                  # Server entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── docs/
│   ├── API.md                          # API documentation
│   ├── DEPLOYMENT.md
│   └── CONFIGURATION.md                # Configuration guide
│
└── README.md                           # Main project README
```

---

## ⚙️ Configuration Management

### Configurable Items (Stored in Database - `Config` Model)

#### 1. **Product Categories**

```javascript
{
  categories: [
    {
      id: "veg",
      name: "Vegetables",
      icon: "🥬",
      imageUrl: "https://images.unsplash.com/photo-vegetables-banner.jpg",
      order: 1,
    },
    {
      id: "fruit",
      name: "Fruits",
      icon: "🍎",
      imageUrl: "https://images.unsplash.com/photo-fruits-banner.jpg",
      order: 2,
    },
    {
      id: "grain",
      name: "Grains",
      icon: "🌾",
      imageUrl: "https://images.unsplash.com/photo-grains-banner.jpg",
      order: 3,
    },
    {
      id: "dairy",
      name: "Dairy",
      icon: "🥛",
      imageUrl: "https://images.unsplash.com/photo-dairy-banner.jpg",
      order: 4,
    },
  ];
}
```

#### 2. **Delivery Configuration**

```javascript
{
  delivery: {
    minimumCharge: 40,
    freeDeliveryAbove: 500,
    deliverySlots: ['9AM-12PM', '12PM-3PM', '3PM-6PM', '6PM-9PM']
  }
}
```

#### 3. **Commission Rates**

```javascript
{
  commission: {
    farmerProductSale: 20,        // Percentage
    jobPosting: 10,                // Percentage
    minCommission: 5,              // Minimum amount in ₹
    maxCommission: 1000            // Maximum amount in ₹
  }
}
```

#### 4. **Work Types (Job Categories)**

```javascript
{
  workTypes: [
    { id: "harvest", name: "Harvesting", icon: "🌾" },
    { id: "plow", name: "Plowing", icon: "🚜" },
    { id: "irrigation", name: "Irrigation", icon: "💧" },
    { id: "sowing", name: "Sowing", icon: "🌱" },
    { id: "pesticide", name: "Pesticide Spraying", icon: "🧴" },
  ];
}
```

#### 5. **Wallet Configuration**

```javascript
{
  wallet: {
    referralBonus: 50,             // Amount in ₹
    minBalance: 0,
    maxBalance: 100000,
    enabled: true
  }
}
```

#### 6. **KYC Configuration**

```javascript
{
  kyc: {
    requiredForSelling: true,
    requiredForHiring: true,
    requiredForWorking: true,
    documentTypes: ['aadhar', 'pan', 'passport', 'driving_license'],
    autoApproval: false            // For mock, can be true
  }
}
```

#### 7. **Order Status Configuration**

```javascript
{
  orderStatuses: [
    { key: "pending", label: "Pending", color: "#FFC107" },
    { key: "confirmed", label: "Confirmed", color: "#2196F3" },
    { key: "out_for_delivery", label: "Out for Delivery", color: "#FF9800" },
    { key: "delivered", label: "Delivered", color: "#4CAF50" },
    { key: "cancelled", label: "Cancelled", color: "#F44336" },
  ];
}
```

#### 8. **Notification Templates**

```javascript
{
  smsTemplates: {
    orderPlaced: 'Your order {orderId} has been placed. Total: ₹{amount}',
    orderConfirmed: 'Your order {orderId} is confirmed and will be delivered soon.',
    kycApproved: 'Your KYC has been approved. You can now access all features.'
  },
  emailTemplates: {
    // Similar structure
  }
}
```

#### 9. **Platform Settings**

```javascript
{
  platform: {
    maintenanceMode: false,
    allowRegistration: true,
    supportWhatsApp: '+919876543210',
    supportEmail: 'support@kisango.com',
    sevaKendraLocations: [...]
  }
}
```

#### 10. **Seed Products Configuration** (For Initial Demo Data)

```javascript
{
  seedProducts: [
    {
      title: "Fresh Tomatoes",
      description: "Organic farm-fresh tomatoes",
      category: "veg",
      price: 40,
      unit: "kg",
      stock: 100,
      imageUrl: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea",
      images: [
        "https://images.unsplash.com/photo-1592924357228-91a4daadcfea",
        "https://images.unsplash.com/photo-tomatoes-2.jpg",
      ],
      isPublished: true,
      harvestDate: "2025-11-10",
    },
    {
      title: "Fresh Apples",
      description: "Crispy Kashmiri apples",
      category: "fruit",
      price: 150,
      unit: "kg",
      stock: 50,
      imageUrl: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb",
      images: ["https://images.unsplash.com/photo-1568702846914-96b305d2aaeb"],
      isPublished: true,
    },
    {
      title: "Basmati Rice",
      description: "Premium aged basmati rice",
      category: "grain",
      price: 120,
      unit: "kg",
      stock: 200,
      imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c",
      images: ["https://images.unsplash.com/photo-1586201375761-83865001e31c"],
      isPublished: true,
    },
    {
      title: "Fresh Milk",
      description: "Pure cow milk from local dairy",
      category: "dairy",
      price: 60,
      unit: "liter",
      stock: 80,
      imageUrl: "https://images.unsplash.com/photo-1563636619-e9143da7973b",
      images: ["https://images.unsplash.com/photo-1563636619-e9143da7973b"],
      isPublished: true,
    },
  ];
}
```

**Note**: All product images should be sourced from:

- **Unsplash**: Free high-quality images
- **Pexels**: Free stock photos
- **Cloudinary**: For user-uploaded images (farmers' products)

---

## 📜 Business Rules & Policies

### 1. **KYC Requirements**

- **Consumers**: No KYC required for browsing and shopping
- **Farmers**: KYC mandatory to sell products or post jobs
- **Workers**: KYC mandatory to apply for jobs
- **KYC Documents**: Aadhar Card (mandatory) + PAN/Passport/Driving License (optional)
- **KYC Approval**: Manual review by admin (no auto-approval)
- **Failed KYC**: Users can re-submit after rejection

### 2. **Product Approval Workflow**

```
Farmer creates product → Status: "Pending" (isPublished: false)
                      ↓
              Admin reviews product
                      ↓
        ┌─────────────┴─────────────┐
        ↓                           ↓
Status: "Approved"          Status: "Rejected"
(isPublished: true)         (isPublished: false)
        ↓                           ↓
Visible to consumers        Not visible (farmer can edit & resubmit)
```

- Products default to `isPublished: false` on creation
- Only admin can approve/reject products
- Only approved products (`isPublished: true`) are visible to consumers
- Farmers can edit rejected products and resubmit for approval

### 3. **Wallet Usage Policy**

- **Purpose**: Platform transactions only (no cash withdrawals)
- **Credit Sources**: Referral bonuses, earnings from sales/jobs
- **Usage**: Pay for orders, job applications (if applicable)
- **Balance Limits**: Min: ₹0, Max: ₹100,000
- **Withdrawal**: Not allowed (platform-only currency)
- **Refunds**: Cancelled orders refunded to wallet

### 4. **Order Management Rules**

- **Minimum Order**: No minimum (delivery charges apply under ₹500)
- **Stock Management**: Real-time stock deduction on order confirmation
- **Overselling Prevention**: Orders rejected if stock insufficient
- **Cancellation**: Allowed before "Out for Delivery" status
- **Refunds**: COD - no refund, Online/Wallet - refund to source

### 5. **Commission Structure**

- **Product Sales**: 20% commission on each sale (paid by farmer)
- **Job Postings**: 10% commission on total job value (paid by farmer)
- **Commission Calculation**: Automatic on order/job completion
- **Commission Payout**: Deducted from farmer's earnings before wallet credit
- **Min/Max Commission**: Min: ₹5, Max: ₹1,000 per transaction

### 6. **Rating System**

- **Who Can Rate**:
  - Consumers rate products (1-5 stars + review)
  - Farmers rate workers (1-5 stars + feedback)
  - Workers rate farmers/jobs (1-5 stars + feedback)
- **Rating Visibility**: Public average rating displayed
- **Rating Edit**: Not allowed once submitted
- **Minimum Rating**: Cannot rate without completed transaction

### 7. **Job Application Rules**

- **Application Limit**: Workers can apply to unlimited jobs
- **Multiple Applications**: Allowed for same farmer (different jobs)
- **Application Status**: Pending → Accepted/Rejected
- **Auto-Close**: Job closes when `workersHired >= workersNeeded`
- **Cancellation**: Farmers can cancel accepted applications before job start date

---

## 🎯 Phased Development Plan

### **PHASE 1: Foundation & Admin Core**

**Goal**: Backend APIs + Admin Panel (Client can see working admin dashboard)

**Duration**: 2-3 weeks

#### Backend Tasks (Phase 1)

- [ ] Project setup with Express + MongoDB
- [ ] Database models: User, Product, Order, Job, KYC, Config
- [ ] JWT authentication setup
- [ ] RBAC middleware implementation
- [ ] Mock services setup (SMS, Email, KYC, Payment)
- [ ] Auth APIs (OTP send/verify, admin login)
- [ ] User APIs (profile, role management)
- [ ] Product CRUD APIs
- [ ] Order management APIs
- [ ] Job posting & application APIs
- [ ] Admin APIs (approve/reject, status updates)
- [ ] Config management APIs
- [ ] Cloudinary integration for file uploads
- [ ] Database seeders (admin user, sample products with images, config, demo orders)
  - [ ] Seed admin user with credentials
  - [ ] Seed products with Unsplash/Pexels image URLs (approved products)
  - [ ] Seed product categories with banner images
  - [ ] Seed platform configuration
  - [ ] Seed demo orders (10-15 orders with various statuses for admin testing)
  - [ ] Seed demo users (2-3 consumers, 2 farmers, 2 workers)
- [ ] Error handling & validation
- [ ] API documentation

#### Frontend Tasks (Phase 1)

- [ ] Project setup with React + Vite + Tailwind
- [ ] Authentication UI (Login page - OTP-based)
- [ ] Protected route setup with RBAC
- [ ] Admin Layout component
- [ ] Admin Dashboard page (metrics cards)
- [ ] Admin: Product Management (list, approve/reject, edit)
- [ ] Admin: Order Management (list, status updates)
- [ ] Admin: Job Management (list, approve/reject)
- [ ] Admin: Worker KYC Management (list, approve/reject)
- [ ] Admin: Configuration Management UI
- [ ] Admin: Reports page (basic stats)
- [ ] Common components (Table, Modal, Form, Button, etc.)
- [ ] API service layer setup
- [ ] Zustand stores (auth, config)
- [ ] Toast notifications
- [ ] Loading states & error handling

**Deliverable**: Working admin panel where client can:

- Login as admin
- View all products, orders, jobs
- Approve/reject KYC, products, jobs
- Update order statuses
- Manage platform configuration

---

### **PHASE 2: Consumer Experience**

**Goal**: Shopping experience for consumers

**Duration**: 2 weeks

#### Backend Tasks (Phase 2)

- [ ] Product search & filter optimization
- [ ] Cart management (if needed as API)
- [ ] Order placement flow refinement
- [ ] Mock payment gateway integration
- [ ] Notification triggers (SMS/Email mocks)

#### Frontend Tasks (Phase 2)

- [ ] Public Homepage
  - [ ] Banner carousel
  - [ ] Category cards
  - [ ] Featured products
  - [ ] Search bar
- [ ] Product Listing page
  - [ ] Grid/List view
  - [ ] Filters (category, price, rating)
  - [ ] Sort options
  - [ ] Pagination
- [ ] Product Detail page
  - [ ] Image gallery
  - [ ] Add to cart
  - [ ] Reviews display
- [ ] Shopping Cart page
  - [ ] Item list with quantity controls
  - [ ] Price calculation
  - [ ] Delivery charges
- [ ] Checkout page
  - [ ] Delivery address form
  - [ ] Payment options (COD + Mock Payment)
  - [ ] Order summary
- [ ] Order Confirmation page
- [ ] Order History page
- [ ] User Profile page
- [ ] Cart store (Zustand)
- [ ] Responsive design for mobile

**Deliverable**: Fully functional e-commerce experience

- Browse products
- Add to cart
- Checkout with COD or mock payment
- View order history

---

### **PHASE 3: Farmer Features**

**Goal**: Farmers can sell produce and hire workers

**Duration**: 2 weeks

#### Backend Tasks (Phase 3)

- [ ] Farmer-specific product creation flow (products default to pending)
- [ ] Product approval/rejection APIs for admin
  - [ ] `PATCH /admin/products/:id/approve` - Approve product
  - [ ] `PATCH /admin/products/:id/reject` - Reject product with reason
  - [ ] Product status change notifications to farmer
- [ ] Commission calculation logic
- [ ] Job posting validation
- [ ] Worker application management APIs
- [ ] Rating system APIs

#### Frontend Tasks (Phase 3)

- [ ] User registration with role selection
- [ ] KYC upload form (Aadhar + documents)
- [ ] KYC status tracking page
- [ ] Farmer Dashboard
  - [ ] My Products (list, create, edit)
  - [ ] Earnings & Commission breakdown
  - [ ] Posted Jobs
  - [ ] Job Applications received
- [ ] Sell Produce Form
  - [ ] Product details
  - [ ] Image upload (multiple)
  - [ ] Price, stock, harvest date
  - [ ] Commission preview
  - [ ] "Pending Approval" status indicator after submission
- [ ] Product Approval Management (Admin)
  - [ ] List of pending products
  - [ ] Product preview modal
  - [ ] Approve/Reject buttons
  - [ ] Rejection reason input
  - [ ] Approval confirmation notification
- [ ] My Products Status Tracking (Farmer)
  - [ ] Status badges: Pending/Approved/Rejected
  - [ ] Rejection reason display
  - [ ] Edit & resubmit functionality for rejected products
- [ ] Hire Worker Form
  - [ ] Work type selection
  - [ ] Wage, date, location
  - [ ] Job description
- [ ] View Worker Applications
  - [ ] Worker profiles
  - [ ] Ratings
  - [ ] Accept/Reject
- [ ] Rate Worker page

**Deliverable**: Farmers can:

- Complete KYC
- List products for sale
- Post job requirements
- Review and hire workers
- Track earnings

---

### **PHASE 4: Worker Features**

**Goal**: Workers can find jobs and build profiles

**Duration**: 1.5 weeks

#### Backend Tasks (Phase 4)

- [ ] Worker profile management
- [ ] Job search & filter optimization
- [ ] Application tracking
- [ ] Rating aggregation for workers

#### Frontend Tasks (Phase 4)

- [ ] Worker Dashboard
  - [ ] Available Jobs
  - [ ] My Applications
  - [ ] My Ratings
  - [ ] Earnings
- [ ] Job Search & Filter page
  - [ ] Filter by location, work type, wage
  - [ ] Job cards with details
- [ ] Job Detail page
  - [ ] Apply button
  - [ ] Farmer details
- [ ] Worker Profile page
  - [ ] Skills & experience
  - [ ] Rating history
  - [ ] Profile picture upload
- [ ] Application Status tracking

**Deliverable**: Workers can:

- Complete KYC
- Browse and apply for jobs
- Track applications
- View ratings and build profile

---

### **PHASE 5: Wallet & Support**

**Goal**: Wallet system and customer support

**Duration**: 1 week

#### Backend Tasks (Phase 5)

- [ ] Wallet model and APIs
- [ ] Referral system implementation
- [ ] Wallet transaction history
- [ ] Balance management

#### Frontend Tasks (Phase 5)

- [ ] Wallet page
  - [ ] Balance display
  - [ ] Transaction history
  - [ ] Referral code & stats
- [ ] Support page
  - [ ] FAQ section
  - [ ] WhatsApp button
  - [ ] Seva Kendra locations
- [ ] Referral system UI
- [ ] Wallet payment option in checkout

**Deliverable**:

- Functional wallet (platform transactions only, no withdrawals)
- Referral program with bonus credits
- Support resources (FAQ, WhatsApp, Seva Kendra locations)

---

### **PHASE 6: Polish & Optimization**

**Goal**: UI refinements, testing, bug fixes

**Duration**: 1-2 weeks

- [ ] Multi-language support (i18next)
- [ ] Performance optimization
- [ ] Mobile responsiveness check
- [ ] Accessibility improvements
- [ ] Error scenario handling
- [ ] Loading states refinement
- [ ] UI/UX polish
- [ ] Cross-browser testing
- [ ] Security audit
- [ ] Documentation completion

**Deliverable**: Production-ready application

---

## 🔐 Role-Based Access Control (RBAC)

### Role Permissions Matrix

| Feature             | Consumer | Farmer   | Worker   | Admin |
| ------------------- | -------- | -------- | -------- | ----- |
| **Shop Products**   | ✅       | ✅       | ✅       | ✅    |
| **Place Orders**    | ✅       | ✅       | ✅       | ❌    |
| **Sell Products**   | ❌       | ✅ (KYC) | ❌       | ❌    |
| **Post Jobs**       | ❌       | ✅ (KYC) | ❌       | ❌    |
| **Apply for Jobs**  | ❌       | ❌       | ✅ (KYC) | ❌    |
| **Use Wallet**      | ✅       | ✅       | ✅       | ❌    |
| **Admin Dashboard** | ❌       | ❌       | ❌       | ✅    |
| **Approve KYC**     | ❌       | ❌       | ❌       | ✅    |
| **Manage Config**   | ❌       | ❌       | ❌       | ✅    |
| **View Reports**    | ❌       | ❌       | ❌       | ✅    |

### Middleware Implementation

```javascript
// backend/src/middleware/rbac.middleware.js

const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ error: "Forbidden: Insufficient permissions" });
    }

    next();
  };
};

const checkKYCStatus = (req, res, next) => {
  if (!req.user.kycVerified) {
    return res.status(403).json({
      error: "KYC verification required",
      kycStatus: req.user.kycStatus,
    });
  }
  next();
};

module.exports = { checkRole, checkKYCStatus };
```

---

## 🔌 API Specifications

### Base URL

```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### POST `/auth/send-otp`

```json
Request: { "phone": "+919876543210" }
Response: {
  "success": true,
  "message": "OTP sent successfully",
  "mockOTP": "1234"  // Only in development
}
```

#### POST `/auth/verify-otp`

```json
Request: {
  "phone": "+919876543210",
  "otp": "1234"
}
Response: {
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "phone": "+919876543210",
    "role": "consumer",
    "kycStatus": "pending"
  }
}
```

#### POST `/auth/admin/login`

```json
Request: {
  "username": "admin",
  "password": "secure_password"
}
Response: {
  "success": true,
  "token": "jwt_token",
  "admin": { ... }
}
```

### User Endpoints

#### GET `/users/me`

- **Auth**: Required
- **Response**: User profile with KYC status

#### POST `/users/kyc`

- **Auth**: Required
- **Body**: `multipart/form-data` with files
- **Response**: KYC submission confirmation

#### PATCH `/users/profile`

- **Auth**: Required
- **Body**: Profile updates
- **Response**: Updated user profile

### Product Endpoints

#### GET `/products`

- **Query Params**: `category`, `search`, `sort`, `minPrice`, `maxPrice`, `page`, `limit`
- **Response**: Paginated product list

#### GET `/products/:id`

- **Response**: Single product details with reviews

#### POST `/products`

- **Auth**: Required (Farmer role + KYC verified)
- **Body**: `multipart/form-data`
- **Response**: Created product (pending approval)

#### PATCH `/products/:id`

- **Auth**: Required (Owner or Admin)
- **Response**: Updated product

#### DELETE `/products/:id`

- **Auth**: Required (Owner or Admin)
- **Response**: Deletion confirmation

### Order Endpoints

#### POST `/orders`

- **Auth**: Required
- **Body**:

```json
{
  "items": [
    { "productId": "...", "quantity": 2 }
  ],
  "deliveryAddress": {
    "name": "John Doe",
    "phone": "+919876543210",
    "addressLine1": "...",
    "city": "...",
    "state": "...",
    "pincode": "..."
  },
  "paymentMethod": "COD" | "WALLET" | "MOCK_ONLINE"
}
```

- **Response**: Created order with order ID

#### GET `/orders/my`

- **Auth**: Required
- **Response**: User's order history

#### GET `/orders/:id`

- **Auth**: Required
- **Response**: Order details

### Job Endpoints

#### GET `/jobs`

- **Query Params**: `workType`, `location`, `minWage`, `maxWage`, `page`, `limit`
- **Response**: Paginated job listings

#### GET `/jobs/:id`

- **Response**: Job details with farmer info

#### POST `/jobs`

- **Auth**: Required (Farmer role + KYC verified)
- **Body**:

```json
{
  "workType": "harvest",
  "wage": 500,
  "wagePeriod": "daily",
  "date": "2025-11-20",
  "duration": 5,
  "workersNeeded": 3,
  "location": {
    "address": "...",
    "coordinates": [lat, lng]
  },
  "description": "..."
}
```

- **Response**: Created job (pending approval)

#### POST `/jobs/:id/apply`

- **Auth**: Required (Worker role + KYC verified)
- **Response**: Application confirmation

#### GET `/jobs/:id/applications`

- **Auth**: Required (Job owner or Admin)
- **Response**: List of applications with worker details

#### PATCH `/jobs/:id/applications/:applicationId`

- **Auth**: Required (Job owner or Admin)
- **Body**: `{ "status": "accepted" | "rejected" }`
- **Response**: Updated application status

### Admin Endpoints

#### GET `/admin/dashboard`

- **Auth**: Required (Admin role)
- **Response**: Dashboard metrics

#### GET `/admin/kyc`

- **Auth**: Required (Admin role)
- **Query**: `status=pending|approved|rejected`
- **Response**: KYC submissions

#### PATCH `/admin/kyc/:id`

- **Auth**: Required (Admin role)
- **Body**: `{ "status": "approved" | "rejected", "remarks": "..." }`
- **Response**: Updated KYC status

#### PATCH `/admin/products/:id/toggle`

- **Auth**: Required (Admin role)
- **Response**: Product publish/unpublish

#### PATCH `/admin/orders/:id/status`

- **Auth**: Required (Admin role)
- **Body**: `{ "status": "confirmed" | "out_for_delivery" | "delivered" }`
- **Response**: Updated order

#### GET `/admin/reports`

- **Auth**: Required (Admin role)
- **Query**: `type=sales|jobs|users&startDate&endDate`
- **Response**: Report data

### Config Endpoints

#### GET `/config`

- **Response**: Public configuration (categories, work types, etc.)

#### PATCH `/config`

- **Auth**: Required (Admin role)
- **Body**: Configuration updates
- **Response**: Updated config

---

## 🔧 Mock Services Implementation

### 1. SMS Service (`backend/src/services/sms.service.js`)

```javascript
/**
 * Mock SMS Service
 * In production, replace with Twilio, AWS SNS, or other SMS provider
 */

class SMSService {
  constructor() {
    this.mockMode = process.env.SMS_MOCK === "true";
  }

  async sendOTP(phone, otp) {
    if (this.mockMode) {
      console.log(`[MOCK SMS] Sending OTP to ${phone}: ${otp}`);
      return { success: true, messageId: `mock_${Date.now()}` };
    }

    // TODO: Integrate real SMS provider
    // const result = await twilioClient.messages.create({...});
    // return result;

    throw new Error("SMS service not configured");
  }

  async sendOrderConfirmation(phone, orderId, amount) {
    if (this.mockMode) {
      console.log(
        `[MOCK SMS] Order ${orderId} confirmed for ${phone}. Amount: ₹${amount}`
      );
      return { success: true };
    }

    // TODO: Integrate real SMS provider
  }

  async sendJobNotification(phone, jobTitle) {
    if (this.mockMode) {
      console.log(`[MOCK SMS] New job application: ${jobTitle} to ${phone}`);
      return { success: true };
    }

    // TODO: Integrate real SMS provider
  }
}

module.exports = new SMSService();
```

### 2. Email Service (`backend/src/services/email.service.js`)

```javascript
/**
 * Mock Email Service
 * In production, replace with SendGrid, AWS SES, or Nodemailer
 */

class EmailService {
  constructor() {
    this.mockMode = process.env.EMAIL_MOCK === "true";
  }

  async sendWelcomeEmail(email, userName) {
    if (this.mockMode) {
      console.log(`[MOCK EMAIL] Welcome email sent to ${email}`);
      return { success: true };
    }

    // TODO: Integrate email provider
  }

  async sendOrderInvoice(email, orderDetails) {
    if (this.mockMode) {
      console.log(
        `[MOCK EMAIL] Invoice sent to ${email} for order ${orderDetails.orderId}`
      );
      return { success: true };
    }

    // TODO: Integrate email provider
  }

  async sendKYCStatusUpdate(email, status) {
    if (this.mockMode) {
      console.log(`[MOCK EMAIL] KYC ${status} notification sent to ${email}`);
      return { success: true };
    }

    // TODO: Integrate email provider
  }
}

module.exports = new EmailService();
```

### 3. KYC Service (`backend/src/services/kyc.service.js`)

```javascript
/**
 * Mock KYC Verification Service
 * In production, integrate with Aadhaar API, DigiLocker, or third-party KYC providers
 */

class KYCService {
  constructor() {
    this.mockMode = process.env.KYC_MOCK === "true";
    this.autoApprove = process.env.KYC_AUTO_APPROVE === "true";
  }

  async verifyDocument(documentType, documentNumber, documentImage) {
    if (this.mockMode) {
      console.log(`[MOCK KYC] Verifying ${documentType}: ${documentNumber}`);

      if (this.autoApprove) {
        return {
          verified: true,
          confidence: 0.95,
          extractedData: {
            name: "Mock Name",
            dob: "1990-01-01",
            address: "Mock Address",
          },
        };
      }

      return {
        verified: false,
        needsManualReview: true,
      };
    }

    // TODO: Integrate real KYC provider (e.g., Aadhaar API)
    // const result = await aadhaarAPI.verify({...});
    // return result;
  }

  async performFaceMatch(selfieImage, documentImage) {
    if (this.mockMode) {
      console.log("[MOCK KYC] Face matching...");
      return { match: true, confidence: 0.89 };
    }

    // TODO: Integrate face matching API
  }
}

module.exports = new KYCService();
```

### 4. Payment Service (`backend/src/services/payment.service.js`)

```javascript
/**
 * Mock Payment Service
 * In production, integrate with Razorpay, Stripe, or PayU
 */

class PaymentService {
  constructor() {
    this.mockMode = process.env.PAYMENT_MOCK === "true";
  }

  async createOrder(amount, currency = "INR", orderId) {
    if (this.mockMode) {
      console.log(`[MOCK PAYMENT] Creating payment order for ₹${amount}`);
      return {
        paymentOrderId: `mock_order_${Date.now()}`,
        amount,
        currency,
        status: "created",
      };
    }

    // TODO: Integrate Razorpay
    // const order = await razorpay.orders.create({
    //   amount: amount * 100, // Razorpay expects paise
    //   currency,
    //   receipt: orderId
    // });
    // return order;
  }

  async verifyPayment(paymentId, orderId, signature) {
    if (this.mockMode) {
      console.log(`[MOCK PAYMENT] Verifying payment ${paymentId}`);
      return { verified: true, status: "captured" };
    }

    // TODO: Integrate Razorpay signature verification
  }

  async refundPayment(paymentId, amount) {
    if (this.mockMode) {
      console.log(`[MOCK PAYMENT] Refunding ₹${amount} for ${paymentId}`);
      return { refundId: `mock_refund_${Date.now()}`, status: "processed" };
    }

    // TODO: Integrate Razorpay refund
  }
}

module.exports = new PaymentService();
```

---

## 🎨 Frontend Implementation Guidelines

### Protected Routes Example

```javascript
// frontend/src/routes/ProtectedRoute.jsx

import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export const AdminRoute = ({ children }) => {
  return <ProtectedRoute requiredRole="admin">{children}</ProtectedRoute>;
};
```

### Route Configuration

```javascript
// frontend/src/routes/routes.jsx

import { createBrowserRouter } from "react-router-dom";
import { ProtectedRoute, AdminRoute } from "./ProtectedRoute";

// Layouts
import MainLayout from "../components/layouts/MainLayout";
import AdminLayout from "../components/layouts/AdminLayout";

// Public Pages
import HomePage from "../pages/public/HomePage";
import LoginPage from "../pages/public/LoginPage";
import ProductsPage from "../pages/public/ProductsPage";
import ProductDetailPage from "../pages/public/ProductDetailPage";

// Consumer Pages
import CartPage from "../pages/consumer/CartPage";
import CheckoutPage from "../pages/consumer/CheckoutPage";
import OrderHistoryPage from "../pages/consumer/OrderHistoryPage";

// Farmer Pages
import FarmerDashboard from "../pages/farmer/FarmerDashboard";
import SellProducePage from "../pages/farmer/SellProducePage";
import HireWorkerPage from "../pages/farmer/HireWorkerPage";

// Worker Pages
import WorkerDashboard from "../pages/worker/WorkerDashboard";
import JobsPage from "../pages/worker/JobsPage";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProducts from "../pages/admin/AdminProducts";
import AdminOrders from "../pages/admin/AdminOrders";
import AdminJobs from "../pages/admin/AdminJobs";
import AdminKYC from "../pages/admin/AdminKYC";
import AdminConfig from "../pages/admin/AdminConfig";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "login", element: <LoginPage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "products/:id", element: <ProductDetailPage /> },

      // Consumer Routes
      {
        path: "cart",
        element: (
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "checkout",
        element: (
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "orders",
        element: (
          <ProtectedRoute>
            <OrderHistoryPage />
          </ProtectedRoute>
        ),
      },

      // Farmer Routes
      {
        path: "farmer/dashboard",
        element: (
          <ProtectedRoute requiredRole="farmer">
            <FarmerDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "farmer/sell-produce",
        element: (
          <ProtectedRoute requiredRole="farmer">
            <SellProducePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "farmer/hire-worker",
        element: (
          <ProtectedRoute requiredRole="farmer">
            <HireWorkerPage />
          </ProtectedRoute>
        ),
      },

      // Worker Routes
      {
        path: "worker/dashboard",
        element: (
          <ProtectedRoute requiredRole="worker">
            <WorkerDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "worker/jobs",
        element: (
          <ProtectedRoute requiredRole="worker">
            <JobsPage />
          </ProtectedRoute>
        ),
      },
    ],
  },

  // Admin Routes (Separate Layout)
  {
    path: "/admin",
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "products", element: <AdminProducts /> },
      { path: "orders", element: <AdminOrders /> },
      { path: "jobs", element: <AdminJobs /> },
      { path: "kyc", element: <AdminKYC /> },
      { path: "config", element: <AdminConfig /> },
    ],
  },
]);
```

### Zustand Store Example

```javascript
// frontend/src/store/authStore.js

import { create } from "zustand";
import { persist } from "zustand/middleware";
import authService from "../services/auth.service";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (phone, otp) => {
        const response = await authService.verifyOTP(phone, otp);
        set({
          user: response.user,
          token: response.token,
          isAuthenticated: true,
        });
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },

      updateUser: (userData) => {
        set({ user: { ...get().user, ...userData } });
      },

      isAdmin: () => {
        return get().user?.role === "admin";
      },

      isFarmer: () => {
        return get().user?.role === "farmer";
      },

      isWorker: () => {
        return get().user?.role === "worker";
      },

      hasKYC: () => {
        return get().user?.kycVerified === true;
      },
    }),
    {
      name: "kisango-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
```

---

## 📐 Technical Specifications

### API Standards

#### Response Format

```javascript
// Success Response
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}

// Error Response
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": { ... }  // Optional
  }
}

// Paginated Response
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalPages": 5,
    "totalItems": 100,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

#### Standardized Error Codes

```javascript
// Authentication Errors
AUTH_TOKEN_MISSING: "Authentication token is required";
AUTH_TOKEN_INVALID: "Invalid or expired authentication token";
AUTH_TOKEN_EXPIRED: "Authentication token has expired";
AUTH_UNAUTHORIZED: "You are not authorized to perform this action";
AUTH_INVALID_OTP: "Invalid or expired OTP";

// Authorization Errors
RBAC_FORBIDDEN: "You do not have permission to access this resource";
RBAC_ROLE_REQUIRED: "This action requires {role} role";
KYC_NOT_VERIFIED: "KYC verification required to perform this action";
KYC_PENDING: "Your KYC is under review";
KYC_REJECTED: "Your KYC was rejected. Please resubmit.";

// Resource Errors
RESOURCE_NOT_FOUND: "Requested resource not found";
RESOURCE_ALREADY_EXISTS: "Resource already exists";
RESOURCE_DELETED: "Resource has been deleted";

// Validation Errors
VALIDATION_ERROR: "Validation failed";
INVALID_INPUT: "Invalid input data";
REQUIRED_FIELD_MISSING: "Required field {fieldName} is missing";
INVALID_FORMAT: "{fieldName} format is invalid";

// Business Logic Errors
INSUFFICIENT_STOCK: "Product stock is insufficient";
INSUFFICIENT_BALANCE: "Wallet balance is insufficient";
ORDER_CANNOT_CANCEL: "Order cannot be cancelled at this stage";
PRODUCT_NOT_PUBLISHED: "Product is not available for purchase";
JOB_ALREADY_APPLIED: "You have already applied for this job";
JOB_POSITIONS_FILLED: "All positions for this job have been filled";

// File Upload Errors
FILE_TOO_LARGE: "File size exceeds maximum limit of {maxSize}MB";
FILE_TYPE_INVALID: "File type {fileType} is not allowed";
FILE_UPLOAD_FAILED: "File upload failed. Please try again.";

// Payment Errors
PAYMENT_FAILED: "Payment processing failed";
PAYMENT_GATEWAY_ERROR: "Payment gateway error. Please try again.";

// Rate Limiting
RATE_LIMIT_EXCEEDED: "Too many requests. Please try again later.";

// Server Errors
INTERNAL_SERVER_ERROR: "Internal server error. Please try again later.";
SERVICE_UNAVAILABLE: "Service temporarily unavailable";
```

### Pagination Defaults

```javascript
const PAGINATION_DEFAULTS = {
  products: {
    limit: 20,
    maxLimit: 100,
  },
  orders: {
    limit: 15,
    maxLimit: 50,
  },
  jobs: {
    limit: 20,
    maxLimit: 100,
  },
  applications: {
    limit: 20,
    maxLimit: 50,
  },
  transactions: {
    limit: 25,
    maxLimit: 100,
  },
};
```

### File Upload Limits

```javascript
const FILE_UPLOAD_LIMITS = {
  // Product images
  productImage: {
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: ["image/jpeg", "image/png", "image/webp"],
    maxFiles: 5,
  },
  // Profile pictures
  profilePicture: {
    maxSize: 2 * 1024 * 1024, // 2MB
    allowedTypes: ["image/jpeg", "image/png"],
    maxFiles: 1,
  },
  // KYC documents
  kycDocument: {
    maxSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ["image/jpeg", "image/png", "image/jpg", "application/pdf"],
    maxFiles: 3,
  },
};
```

### Rate Limiting Rules

```javascript
const RATE_LIMITS = {
  // Authentication endpoints
  auth: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 5, // 5 OTP requests per 15 minutes
  },
  // General API endpoints
  api: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100, // 100 requests per 15 minutes
  },
  // File uploads
  upload: {
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 20, // 20 uploads per hour
  },
  // Admin endpoints
  admin: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 200, // Higher limit for admin
  },
};
```

**Implementation**: Use `express-rate-limit` middleware

```javascript
const rateLimit = require("express-rate-limit");

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    error: {
      code: "RATE_LIMIT_EXCEEDED",
      message: "Too many requests. Please try again later.",
    },
  },
});

// Apply to routes
app.use("/api/v1/auth", authLimiter);
```

### Performance Targets

- API Response Time: < 200ms (95th percentile)
- Database Queries: < 100ms (95th percentile)
- Image Upload: < 5s for 5MB file
- Page Load Time: < 2s (First Contentful Paint)
- Time to Interactive: < 3s

### Security Standards

- **Password Hashing**: bcrypt with salt rounds = 10
- **JWT Expiry**: 7 days (configurable)
- **HTTPS Only**: All production traffic
- **CORS**: Whitelist frontend origin only
- **Input Sanitization**: All user inputs
- **SQL Injection Protection**: Mongoose parameterized queries
- **XSS Protection**: Helmet.js middleware
- **CSRF Protection**: Not required (JWT-based auth)

---

## 📝 Environment Variables

### Backend `.env`

```env
# Server
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/kisango

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRY=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Mock Services (set to 'false' in production)
SMS_MOCK=true
EMAIL_MOCK=true
KYC_MOCK=true
KYC_AUTO_APPROVE=false
PAYMENT_MOCK=true

# OTP
OTP_MOCK=true
OTP_DEFAULT=1234

# CORS
CORS_ORIGIN=http://localhost:5173

# Admin Credentials (for seeding)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=Admin@123
ADMIN_EMAIL=admin@kisango.com

# Platform
SUPPORT_WHATSAPP=+919876543210
SUPPORT_EMAIL=support@kisango.com
```

### Frontend `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_APP_NAME=KISANGO
VITE_APP_TAGLINE=India's First Agri & Labor Platform
```

---

## 📚 MongoDB Database Schemas

### Complete Mongoose Schema Implementations

Below are the complete Mongoose schemas for all entities in the KISANGO platform. These should be implemented in the `backend/src/models/` directory.

---

### User Schema (`User.js`)

```javascript
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: /^[+]?[0-9]{10,15}$/, // Phone validation
    },
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: /^\S+@\S+\.\S+$/, // Email validation
    },
    role: {
      type: String,
      enum: ["consumer", "farmer", "worker", "admin"],
      default: "consumer",
      index: true,
    },
    kycStatus: {
      type: String,
      enum: ["not_started", "pending", "approved", "rejected"],
      default: "not_started",
      index: true,
    },
    kycVerified: {
      type: Boolean,
      default: false,
    },
    kycData: {
      type: Schema.Types.ObjectId,
      ref: "KYC",
    },
    walletBalance: {
      type: Number,
      default: 0,
      min: 0,
    },
    referralCode: {
      type: String,
      unique: true,
      sparse: true, // Allow null values
    },
    referredBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    profilePicture: {
      type: String, // Cloudinary URL
    },
    // Worker-specific fields
    skills: [{ type: String }],
    experience: { type: Number }, // Years of experience
    // Farmer-specific fields
    farmLocation: {
      address: String,
      city: String,
      state: String,
      pincode: String,
      coordinates: [Number], // [lat, lng]
    },
    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    lastLogin: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  }
);

// Indexes for performance
userSchema.index({ phone: 1 });
userSchema.index({ role: 1, kycVerified: 1 });
userSchema.index({ referralCode: 1 });

// Virtual for full name or display name
userSchema.virtual("displayName").get(function () {
  return this.name || this.phone;
});

// Method to check if user can sell products
userSchema.methods.canSellProducts = function () {
  return this.role === "farmer" && this.kycVerified;
};

// Method to check if user can post jobs
userSchema.methods.canPostJobs = function () {
  return this.role === "farmer" && this.kycVerified;
};

// Method to check if user can apply for jobs
userSchema.methods.canApplyForJobs = function () {
  return this.role === "worker" && this.kycVerified;
};

module.exports = mongoose.model("User", userSchema);
```

### Product Schema (`Product.js`)

```javascript
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const productSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      index: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    unit: {
      type: String,
      default: "kg",
      enum: ["kg", "gram", "liter", "ml", "piece", "dozen", "bundle"],
    },
    stock: {
      type: Number,
      required: [true, "Stock is required"],
      min: 0,
      default: 0,
    },
    imageUrl: {
      type: String,
      required: [true, "At least one product image is required"],
    }, // Primary/thumbnail image URL
    images: [
      {
        type: String,
      },
    ], // Array of image URLs (Cloudinary URLs or Unsplash/Pexels URLs)
    imageSource: {
      type: String,
      enum: ["cloudinary", "unsplash", "pexels", "other"],
      default: "cloudinary",
    },
    seller: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "published", "unpublished"],
      default: "pending",
      index: true,
    },
    isPublished: {
      type: Boolean,
      default: false,
      index: true,
    },
    harvestDate: {
      type: Date,
    },
    commissionRate: {
      type: Number,
      min: 0,
      max: 100,
      default: 20,
    }, // Percentage
    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
    reviews: [
      {
        user: { type: Schema.Types.ObjectId, ref: "User" },
        rating: { type: Number, min: 1, max: 5 },
        comment: { type: String, maxlength: 500 },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    reviewsCount: { type: Number, default: 0 },
    soldCount: { type: Number, default: 0 },
    views: { type: Number, default: 0 }, // Track product views
    isFeatured: { type: Boolean, default: false }, // For homepage featured section
    tags: [{ type: String }], // For better search (e.g., 'organic', 'fresh', 'seasonal')
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance
productSchema.index({ category: 1, isPublished: 1 });
productSchema.index({ seller: 1, status: 1 });
productSchema.index({ title: "text", description: "text", tags: "text" }); // Text search
productSchema.index({ price: 1 });
productSchema.index({ "ratings.average": -1 });

// Virtual for calculating commission amount
productSchema.virtual("commissionAmount").get(function () {
  return (this.price * this.commissionRate) / 100;
});

// Method to check if product is in stock
productSchema.methods.isInStock = function () {
  return this.stock > 0;
};

// Method to decrement stock
productSchema.methods.decrementStock = function (quantity) {
  if (this.stock >= quantity) {
    this.stock -= quantity;
    this.soldCount += quantity;
    return true;
  }
  return false;
};

// Method to add review
productSchema.methods.addReview = function (userId, rating, comment) {
  this.reviews.push({ user: userId, rating, comment });
  this.reviewsCount = this.reviews.length;

  // Recalculate average rating
  const totalRating = this.reviews.reduce(
    (sum, review) => sum + review.rating,
    0
  );
  this.ratings.average = totalRating / this.reviews.length;
  this.ratings.count = this.reviews.length;
};

module.exports = mongoose.model("Product", productSchema);
```

**Image Handling Notes**:

- `imageUrl`: Primary display image (shown in listings, thumbnails)
- `images`: Full array of product images (gallery in detail page)
- `imageSource`: Track where images come from for proper attribution
- Seed products use Unsplash/Pexels URLs
- Farmer-uploaded products use Cloudinary URLs

---

### Order Schema (`Order.js`)

```javascript
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const orderSchema = new Schema(
  {
    orderId: {
      type: String,
      unique: true,
      required: true,
      uppercase: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    items: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        productSnapshot: {
          // Store product details at time of order
          title: String,
          imageUrl: String,
          category: String,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
          min: 0,
        },
        seller: {
          type: Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        commission: {
          rate: { type: Number }, // Percentage
          amount: { type: Number }, // Actual commission in ₹
        },
      },
    ],
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    deliveryCharge: {
      type: Number,
      required: true,
      min: 0,
    },
    discount: {
      amount: { type: Number, default: 0 },
      code: { type: String }, // For future coupon codes
      description: { type: String },
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    deliveryAddress: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      addressLine1: { type: String, required: true },
      addressLine2: { type: String },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      coordinates: [Number], // [lat, lng] for future delivery tracking
    },
    paymentMethod: {
      type: String,
      enum: ["COD", "WALLET", "ONLINE"],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
      index: true,
    },
    paymentId: {
      type: String, // Razorpay payment ID
    },
    paymentDetails: {
      transactionId: String,
      paymentGateway: String,
      paidAt: Date,
    },
    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "out_for_delivery",
        "delivered",
        "cancelled",
      ],
      default: "pending",
      index: true,
    },
    statusHistory: [
      {
        status: String,
        timestamp: { type: Date, default: Date.now },
        updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
        remarks: String,
      },
    ],
    deliverySlot: {
      type: String,
    },
    estimatedDeliveryDate: { type: Date },
    actualDeliveryDate: { type: Date },
    commissions: [
      {
        seller: { type: Schema.Types.ObjectId, ref: "User" },
        amount: { type: Number },
        status: { type: String, enum: ["pending", "paid"], default: "pending" },
      },
    ],
    totalCommission: { type: Number, default: 0 },
    notes: { type: String }, // Special delivery instructions
    cancellationReason: { type: String },
    cancelledBy: { type: Schema.Types.ObjectId, ref: "User" },
    cancelledAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance
orderSchema.index({ orderId: 1 });
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ "items.seller": 1 });

// Pre-save hook to generate orderId
orderSchema.pre("save", async function (next) {
  if (!this.orderId) {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    this.orderId = `KG${timestamp}${random}`;
  }
  next();
});

// Method to update order status
orderSchema.methods.updateStatus = function (newStatus, updatedBy, remarks) {
  this.status = newStatus;
  this.statusHistory.push({
    status: newStatus,
    updatedBy,
    remarks,
  });

  if (newStatus === "delivered") {
    this.actualDeliveryDate = new Date();
    this.paymentStatus = "completed";
  }
};

// Method to calculate total commission
orderSchema.methods.calculateCommissions = function () {
  let totalCommission = 0;
  this.items.forEach((item) => {
    if (item.commission && item.commission.amount) {
      totalCommission += item.commission.amount * item.quantity;
    }
  });
  this.totalCommission = totalCommission;
};

// Static method to get user's order stats
orderSchema.statics.getUserStats = async function (userId) {
  const stats = await this.aggregate([
    { $match: { user: userId } },
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        totalSpent: { $sum: "$total" },
        completedOrders: {
          $sum: { $cond: [{ $eq: ["$status", "delivered"] }, 1, 0] },
        },
      },
    },
  ]);
  return stats[0] || { totalOrders: 0, totalSpent: 0, completedOrders: 0 };
};

module.exports = mongoose.model("Order", orderSchema);
```

---

### Job Schema (`Job.js`)

```javascript
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const jobSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      maxlength: 200,
    },
    workType: {
      type: String,
      required: [true, "Work type is required"],
      index: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    farmer: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    wage: {
      type: Number,
      required: [true, "Wage is required"],
      min: 0,
    },
    wagePeriod: {
      type: String,
      enum: ["hourly", "daily", "weekly", "monthly"],
      default: "daily",
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
      index: true,
    },
    endDate: { type: Date },
    duration: {
      type: Number,
      min: 1,
    }, // days
    workersNeeded: {
      type: Number,
      default: 1,
      min: 1,
    },
    workersHired: {
      type: Number,
      default: 0,
    },
    location: {
      address: { type: String, required: true },
      city: { type: String, required: true, index: true },
      state: { type: String, required: true },
      pincode: { type: String },
      coordinates: [Number], // [lat, lng]
    },
    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "active",
        "in_progress",
        "completed",
        "cancelled",
      ],
      default: "pending",
      index: true,
    },
    applications: [
      {
        type: Schema.Types.ObjectId,
        ref: "JobApplication",
      },
    ],
    selectedWorkers: [
      {
        worker: { type: Schema.Types.ObjectId, ref: "User" },
        hiredAt: { type: Date, default: Date.now },
        completedAt: { type: Date },
        rating: { type: Number, min: 1, max: 5 },
        review: { type: String, maxlength: 500 },
        paymentStatus: {
          type: String,
          enum: ["pending", "paid"],
          default: "pending",
        },
      },
    ],
    requirements: {
      skills: [{ type: String }],
      experience: { type: Number }, // Minimum years
      equipment: [{ type: String }],
    },
    commissionRate: {
      type: Number,
      min: 0,
      max: 100,
      default: 10,
    }, // Percentage
    commissionAmount: { type: Number },
    isPaid: { type: Boolean, default: false },
    adminRemarks: { type: String },
    rejectionReason: { type: String },
    viewCount: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance
jobSchema.index({ farmer: 1, status: 1 });
jobSchema.index({ workType: 1, status: 1 });
jobSchema.index({ "location.city": 1, status: 1 });
jobSchema.index({ startDate: 1, status: 1 });

// Virtual to check if job is full
jobSchema.virtual("isFull").get(function () {
  return this.workersHired >= this.workersNeeded;
});

// Virtual to check if job is active
jobSchema.virtual("isActive").get(function () {
  return this.status === "active" || this.status === "approved";
});

// Method to add application
jobSchema.methods.addApplication = function (applicationId) {
  if (!this.applications.includes(applicationId)) {
    this.applications.push(applicationId);
  }
};

// Method to hire worker
jobSchema.methods.hireWorker = function (workerId) {
  if (this.workersHired < this.workersNeeded) {
    this.selectedWorkers.push({ worker: workerId });
    this.workersHired += 1;
    return true;
  }
  return false;
};

// Method to rate worker
jobSchema.methods.rateWorker = function (workerId, rating, review) {
  const workerEntry = this.selectedWorkers.find(
    (w) => w.worker.toString() === workerId.toString()
  );
  if (workerEntry) {
    workerEntry.rating = rating;
    workerEntry.review = review;
    workerEntry.completedAt = new Date();
    return true;
  }
  return false;
};

// Static method to get jobs by location
jobSchema.statics.getJobsByLocation = function (
  city,
  workType,
  status = "active"
) {
  return this.find({
    "location.city": new RegExp(city, "i"),
    workType: workType,
    status: status,
  }).populate("farmer", "name phone profilePicture");
};

module.exports = mongoose.model("Job", jobSchema);
```

---

### JobApplication Schema (`JobApplication.js`)

```javascript
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const jobApplicationSchema = new Schema(
  {
    job: {
      type: Schema.Types.ObjectId,
      ref: "Job",
      required: true,
      index: true,
    },
    worker: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "withdrawn"],
      default: "pending",
      index: true,
    },
    coverLetter: {
      type: String,
      maxlength: 1000,
    },
    availability: {
      startDate: { type: Date },
      flexible: { type: Boolean, default: true },
    },
    expectedWage: { type: Number }, // If different from posted wage
    experience: { type: String }, // Brief work experience
    rejectionReason: { type: String },
    respondedAt: { type: Date },
    respondedBy: { type: Schema.Types.ObjectId, ref: "User" }, // Farmer who responded
    createdAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

// Compound index to prevent duplicate applications
jobApplicationSchema.index({ job: 1, worker: 1 }, { unique: true });

// Index for queries
jobApplicationSchema.index({ job: 1, status: 1 });
jobApplicationSchema.index({ worker: 1, status: 1 });

// Method to accept application
jobApplicationSchema.methods.accept = function (respondedBy) {
  this.status = "accepted";
  this.respondedAt = new Date();
  this.respondedBy = respondedBy;
};

// Method to reject application
jobApplicationSchema.methods.reject = function (reason, respondedBy) {
  this.status = "rejected";
  this.rejectionReason = reason;
  this.respondedAt = new Date();
  this.respondedBy = respondedBy;
};

// Static method to get worker's application history
jobApplicationSchema.statics.getWorkerHistory = async function (workerId) {
  return this.find({ worker: workerId })
    .populate("job", "title workType wage location startDate")
    .sort({ createdAt: -1 });
};

module.exports = mongoose.model("JobApplication", jobApplicationSchema);
```

---

### KYC Schema (`KYC.js`)

```javascript
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const kycSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // One KYC per user
      index: true,
    },
    documentType: {
      type: String,
      enum: ["aadhar", "pan", "passport", "driving_license"],
      required: [true, "Document type is required"],
    },
    documentNumber: {
      type: String,
      required: [true, "Document number is required"],
      trim: true,
      uppercase: true,
    },
    documentImages: [
      {
        type: String, // Cloudinary URLs
        required: true,
      },
    ],
    selfieImage: {
      type: String, // Cloudinary URL for face match
    },
    status: {
      type: String,
      enum: [
        "pending",
        "under_review",
        "approved",
        "rejected",
        "resubmission_required",
      ],
      default: "pending",
      index: true,
    },
    verificationData: {
      type: Schema.Types.Mixed, // Data from KYC service (mock or real)
    },
    extractedInfo: {
      name: { type: String },
      dob: { type: Date },
      address: { type: String },
      faceMatchScore: { type: Number }, // 0-1 confidence score
    },
    adminRemarks: {
      type: String,
      maxlength: 1000,
    },
    resubmissionNotes: {
      type: String, // What needs to be fixed
    },
    submittedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    reviewedAt: {
      type: Date,
    },
    reviewedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    verificationMethod: {
      type: String,
      enum: ["manual", "auto", "hybrid"],
      default: "manual",
    },
    attemptCount: {
      type: Number,
      default: 1,
    },
    expiryDate: { type: Date }, // For document expiry tracking
    createdAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

// Indexes
kycSchema.index({ user: 1 });
kycSchema.index({ status: 1, submittedAt: -1 });

// Method to approve KYC
kycSchema.methods.approve = function (reviewerId, remarks) {
  this.status = "approved";
  this.reviewedAt = new Date();
  this.reviewedBy = reviewerId;
  this.adminRemarks = remarks;
};

// Method to reject KYC
kycSchema.methods.reject = function (reviewerId, remarks) {
  this.status = "rejected";
  this.reviewedAt = new Date();
  this.reviewedBy = reviewerId;
  this.adminRemarks = remarks;
};

// Method to request resubmission
kycSchema.methods.requestResubmission = function (reviewerId, notes) {
  this.status = "resubmission_required";
  this.reviewedAt = new Date();
  this.reviewedBy = reviewerId;
  this.resubmissionNotes = notes;
  this.attemptCount += 1;
};

// Static method to get pending KYC count
kycSchema.statics.getPendingCount = function () {
  return this.countDocuments({ status: "pending" });
};

module.exports = mongoose.model("KYC", kycSchema);
```

---

### Config Schema (`Config.js`)

```javascript
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const configSchema = new Schema(
  {
    key: {
      type: String,
      unique: true,
      required: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    value: {
      type: Schema.Types.Mixed,
      required: true,
    },
    description: {
      type: String,
      maxlength: 500,
    },
    category: {
      type: String,
      enum: [
        "products",
        "orders",
        "platform",
        "jobs",
        "wallet",
        "kyc",
        "notifications",
        "general",
      ],
      required: true,
      index: true,
    },
    dataType: {
      type: String,
      enum: ["string", "number", "boolean", "array", "object"],
      required: true,
    },
    isEditable: {
      type: Boolean,
      default: true, // Some configs might be read-only
    },
    isPublic: {
      type: Boolean,
      default: false, // Whether to expose in public API
    },
    validationRules: {
      min: { type: Number },
      max: { type: Number },
      pattern: { type: String },
      enum: [{ type: String }],
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    version: {
      type: Number,
      default: 1,
    },
    history: [
      {
        value: Schema.Types.Mixed,
        updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
        updatedAt: { type: Date, default: Date.now },
      },
    ],
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
configSchema.index({ key: 1 });
configSchema.index({ category: 1 });

// Pre-save hook to track version history
configSchema.pre("save", function (next) {
  if (this.isModified("value")) {
    this.history.push({
      value: this.value,
      updatedBy: this.updatedBy,
      updatedAt: new Date(),
    });
    this.version += 1;
  }
  next();
});

// Method to get config value
configSchema.methods.getValue = function () {
  return this.value;
};

// Static method to get config by key
configSchema.statics.getByKey = async function (key) {
  const config = await this.findOne({ key: key.toUpperCase() });
  return config ? config.value : null;
};

// Static method to set config value
configSchema.statics.setByKey = async function (key, value, updatedBy) {
  const config = await this.findOne({ key: key.toUpperCase() });
  if (config) {
    config.value = value;
    config.updatedBy = updatedBy;
    await config.save();
    return config;
  }
  return null;
};

// Static method to get all public configs
configSchema.statics.getPublicConfigs = function () {
  return this.find({ isPublic: true }).select("key value description category");
};

module.exports = mongoose.model("Config", configSchema);
```

**Example Config Documents**:

```javascript
// Product Categories
{
  key: 'PRODUCT_CATEGORIES',
  value: [...],
  category: 'products',
  dataType: 'array',
  isPublic: true
}

// Delivery Configuration
{
  key: 'DELIVERY_CONFIG',
  value: { minimumCharge: 40, freeDeliveryAbove: 500 },
  category: 'orders',
  dataType: 'object',
  isPublic: true
}

// Commission Rates
{
  key: 'COMMISSION_RATES',
  value: { farmerProductSale: 20, jobPosting: 10 },
  category: 'platform',
  dataType: 'object',
  isPublic: false
}
```

---

### Wallet Transaction Schema (`WalletTransaction.js`)

```javascript
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const walletTransactionSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["credit", "debit"],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    balanceBefore: {
      type: Number,
      required: true,
    },
    balanceAfter: {
      type: Number,
      required: true,
    },
    transactionType: {
      type: String,
      enum: [
        "referral_bonus",
        "order_payment",
        "refund",
        "commission_payout",
        "admin_adjustment",
        "top_up",
      ],
      required: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    referenceId: {
      type: String, // Order ID, Job ID, etc.
    },
    referenceModel: {
      type: String,
      enum: ["Order", "Job", "User"],
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "reversed"],
      default: "completed",
    },
    processedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    }, // Admin who processed (if applicable)
    metadata: {
      type: Schema.Types.Mixed, // Additional transaction details
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
walletTransactionSchema.index({ user: 1, createdAt: -1 });
walletTransactionSchema.index({ user: 1, type: 1 });
walletTransactionSchema.index({ transactionType: 1 });

// Static method to get user's transaction history
walletTransactionSchema.statics.getUserTransactions = function (
  userId,
  limit = 50
) {
  return this.find({ user: userId }).sort({ createdAt: -1 }).limit(limit);
};

// Static method to calculate total credits/debits
walletTransactionSchema.statics.getUserStats = async function (userId) {
  const stats = await this.aggregate([
    { $match: { user: userId, status: "completed" } },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
  ]);

  const result = {
    totalCredit: 0,
    totalDebit: 0,
    creditCount: 0,
    debitCount: 0,
  };
  stats.forEach((stat) => {
    if (stat._id === "credit") {
      result.totalCredit = stat.total;
      result.creditCount = stat.count;
    } else {
      result.totalDebit = stat.total;
      result.debitCount = stat.count;
    }
  });

  return result;
};

module.exports = mongoose.model("WalletTransaction", walletTransactionSchema);
```

---

### Notification Schema (`Notification.js`)

```javascript
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const notificationSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["order", "job", "kyc", "payment", "general", "promotion"],
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    data: {
      type: Schema.Types.Mixed, // Additional data (order ID, job ID, etc.)
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    readAt: {
      type: Date,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    actionUrl: {
      type: String, // Deep link or URL to relevant page
    },
    expiresAt: {
      type: Date, // For time-sensitive notifications
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
notificationSchema.index({ user: 1, isRead: 1, createdAt: -1 });
notificationSchema.index({ user: 1, type: 1 });

// Method to mark as read
notificationSchema.methods.markAsRead = function () {
  this.isRead = true;
  this.readAt = new Date();
};

// Static method to get unread count
notificationSchema.statics.getUnreadCount = function (userId) {
  return this.countDocuments({ user: userId, isRead: false });
};

// Static method to mark all as read
notificationSchema.statics.markAllAsRead = function (userId) {
  return this.updateMany(
    { user: userId, isRead: false },
    { isRead: true, readAt: new Date() }
  );
};

module.exports = mongoose.model("Notification", notificationSchema);
```

---

---

## 🚀 Getting Started

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run seed  # Seed database with admin and sample data
npm run dev   # Start development server
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with API URL
npm run dev   # Start development server
```

### Default Admin Credentials

```
Username: admin
Password: Admin@123
```

---

## 📋 Checklist for Developers

### Phase 1 Completion Checklist

- [ ] Backend server running on port 5000
- [ ] MongoDB connected successfully
- [ ] Admin can login
- [ ] Admin dashboard showing metrics
- [ ] Admin can approve/reject products
- [ ] Admin can update order status
- [ ] Admin can manage KYC requests
- [ ] Configuration management working
- [ ] All mock services logging correctly
- [ ] API documentation complete

### Phase 2 Completion Checklist

- [ ] Homepage with categories rendering
- [ ] Product listing with filters working
- [ ] Product detail page functional
- [ ] Add to cart working
- [ ] Cart page with quantity controls
- [ ] Checkout with COD and mock payment
- [ ] Order confirmation page
- [ ] Order history visible
- [ ] Responsive on mobile

### Phase 3 Completion Checklist

- [ ] User registration with role selection
- [ ] KYC upload form working (only for farmers & workers)
- [ ] Farmer can list products (default status: pending)
- [ ] Admin can approve/reject products with reasons
- [ ] Product approval notifications working
- [ ] Farmer can see product status (Pending/Approved/Rejected)
- [ ] Farmer can edit & resubmit rejected products
- [ ] Only approved products visible to consumers
- [ ] Farmer dashboard showing products & earnings
- [ ] Job posting form functional
- [ ] Farmer can view applications
- [ ] Commission calculation correct
- [ ] Rating system working

### Phase 4 Completion Checklist

- [ ] Worker dashboard functional
- [ ] Job search and filters working
- [ ] Worker can apply for jobs
- [ ] Application tracking visible
- [ ] Worker profile editable
- [ ] Rating display correct

### Phase 5 Completion Checklist

- [ ] Wallet balance visible
- [ ] Wallet transactions working
- [ ] Referral code generation
- [ ] Referral bonus credited
- [ ] Support page with FAQ
- [ ] WhatsApp integration working

### Phase 6 Completion Checklist

- [ ] All languages (EN, MR, HI) working
- [ ] Performance optimized
- [ ] Mobile responsive verified
- [ ] Error handling robust
- [ ] Security audit passed
- [ ] Documentation complete

---

## 🎯 Success Metrics

### Phase 1 Success

- Admin can perform all management tasks
- All APIs functional and documented
- Mock services working as expected

### Phase 2 Success

- Complete shopping flow works end-to-end
- Users can place orders successfully
- Responsive design works on mobile

### Phase 3 Success

- Farmers can list products and post jobs
- Commission calculations are accurate
- KYC approval flow works

### Phase 4 Success

- Workers can find and apply for jobs
- Rating system functional
- Application tracking works

### Final Success

- All user flows complete
- Performance meets targets
- Production-ready code
- Comprehensive documentation

---

## 📞 Support & Documentation

### API Documentation

Full API documentation will be available at `/docs/API.md`

### Configuration Guide

Platform configuration guide at `/docs/CONFIGURATION.md`

### Deployment Guide

Deployment instructions at `/docs/DEPLOYMENT.md`

---

## 🔮 Future Enhancements (Post-MVP)

1. **Offers & Discounts Module**

   - Promotional banners
   - Coupon codes
   - Seasonal campaigns

2. **Real Integrations**

   - Razorpay payment gateway
   - Twilio SMS
   - SendGrid email
   - Aadhaar KYC API

3. **Advanced Features**

   - Real-time notifications
   - Chat between farmer and worker
   - GPS tracking for delivery
   - Analytics dashboard
   - Mobile apps (iOS/Android)

4. **AI/ML Features**
   - Product recommendations
   - Dynamic pricing
   - Fraud detection
   - Demand forecasting

---

## 🚀 Deployment Recommendations

### Frontend Hosting Options

#### Option 1: **Vercel** (Recommended)

- **Pros**: Zero-config deployment, automatic HTTPS, global CDN, preview deployments
- **Cons**: None for React apps
- **Setup**: Connect GitHub repo → Auto-deploy on push
- **Pricing**: Free tier sufficient for MVP

#### Option 2: **Netlify**

- **Pros**: Similar to Vercel, form handling, serverless functions
- **Cons**: Slightly slower build times
- **Setup**: Connect GitHub repo → Configure build command
- **Pricing**: Free tier sufficient

#### Option 3: **Cloudflare Pages**

- **Pros**: Fast global CDN, unlimited bandwidth on free tier
- **Cons**: Less plugin ecosystem
- **Pricing**: Free tier generous

### Backend Hosting Options

#### Option 1: **Railway** (Recommended)

- **Pros**: Easy MongoDB + Node.js deployment, automatic SSL, environment variables
- **Cons**: Paid after free trial ($5/month)
- **Setup**: Connect GitHub → Add MongoDB service → Deploy
- **Pricing**: $5-10/month for MVP

#### Option 2: **Render**

- **Pros**: Free tier available, managed PostgreSQL/MongoDB, automatic deploys
- **Cons**: Cold starts on free tier (slow first request)
- **Setup**: Connect GitHub → Configure start command
- **Pricing**: Free tier for testing, $7/month for production

#### Option 3: **DigitalOcean App Platform**

- **Pros**: Simple deployment, MongoDB Atlas integration, predictable pricing
- **Cons**: Minimum $5/month (no free tier)
- **Setup**: Connect GitHub → Add environment variables
- **Pricing**: $5/month for basic app

#### Option 4: **AWS (EC2 + MongoDB Atlas)**

- **Pros**: Full control, scalable, professional
- **Cons**: Requires DevOps knowledge, complex setup
- **Setup**: Manual EC2 instance + MongoDB Atlas + Nginx
- **Pricing**: ~$10-20/month

### Database Hosting

#### **MongoDB Atlas** (Strongly Recommended)

- **Free Tier**: 512MB storage (sufficient for MVP)
- **Pros**: Managed service, automatic backups, global clusters
- **Setup**: Create cluster → Get connection string → Add to env
- **Pricing**: Free tier → $9/month for production

### Media Storage

#### **Cloudinary** (Recommended)

- **Free Tier**: 25GB storage, 25GB bandwidth/month
- **Pros**: Image optimization, transformations, CDN
- **Setup**: Create account → Get API keys → Configure in backend
- **Pricing**: Free tier sufficient for MVP

### Recommended MVP Stack

```
Frontend: Vercel (Free)
Backend: Railway ($5-10/month)
Database: MongoDB Atlas (Free tier)
Media: Cloudinary (Free tier)
Domain: Namecheap/GoDaddy ($10/year)

Total Cost: ~$5-10/month for MVP
```

### CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml (Example for backend)
name: Deploy Backend

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: |
          # Railway auto-deploys on git push
          echo "Deployed to Railway"
```

### Pre-Deployment Checklist

- [ ] Environment variables configured
- [ ] Database seeded with initial data
- [ ] Cloudinary configured for image uploads
- [ ] CORS configured for production frontend URL
- [ ] Rate limiting enabled
- [ ] Error logging setup (e.g., Sentry)
- [ ] API documentation published
- [ ] Admin credentials secured
- [ ] SSL certificates configured (automatic with hosting providers)
- [ ] Domain name purchased and DNS configured
- [ ] Performance testing completed
- [ ] Security audit completed

---

**Document Version**: 3.1  
**Last Updated**: November 13, 2025  
**Status**: Production-Ready Development Blueprint

---

## 📝 Quick Start Summary

1. **Phase 1**: Backend + Admin Panel (2-3 weeks)
2. **Phase 2**: Consumer Shopping (2 weeks)
3. **Phase 3**: Farmer Features (2 weeks)
4. **Phase 4**: Worker Features (1.5 weeks)
5. **Phase 5**: Wallet & Support (1 week)
6. **Phase 6**: Polish & Launch (1-2 weeks)

**Total Estimated Time**: 9-11 weeks

---

_This document serves as the complete development blueprint for KISANGO platform. All development should follow this phased approach with clear separation between UI and Backend tasks._
