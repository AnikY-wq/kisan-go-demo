# KISANGO Platform - Product Requirements Document

## 1. Executive Summary

### 1.1 Project Overview

KISANGO is India's First Agri & Labor Platform - a unified digital marketplace connecting farmers, workers, and consumers in a single ecosystem. The platform enables users to buy groceries, sell agricultural produce, hire workers, find jobs, and access seasonal offers through a modern web application.

### 1.2 Project Identity

- **Name**: KISANGO
- **Tagline**: "India's First Agri & Labor Platform"
- **Brand Colors**:
  - Primary Green: `#4CAF50`
  - Accent Gold: `#FFC107`
  - Dark: `#333333`
  - White: `#FFFFFF`

### 1.3 Target Users

- **Consumers**: Individuals purchasing groceries and fresh produce
- **Farmers**: Agricultural producers selling their harvest and hiring workers
- **Workers**: Agricultural laborers seeking employment opportunities
- **Administrators**: Platform managers overseeing operations

---

## 2. Technical Architecture

### 2.1 Technology Stack

#### Frontend (Customer Web Application)

- **Framework**: React 18+ with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Internationalization**: i18next (English, Marathi, Hindi)
- **Design Philosophy**: Responsive, mobile-first design inspired by Blinkit/KisanKonnect

#### Admin Panel

- **Framework**: React 18+ with Vite
- **Styling**: Tailwind CSS
- **Purpose**: Separate administrative interface for platform management

#### Backend API

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (Access Token)
- **File Upload**: Multer + Cloudinary integration
- **Validation**: Joi
- **Notifications**: Mock SMS/Email functions (ready for integration)

### 2.2 Project Structure

```
kisango/
├── apps/
│   ├── web/                    # Customer-facing application
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── pages/         # Page components
│   │   │   ├── components/    # Reusable UI components
│   │   │   ├── services/      # API integration layer
│   │   │   ├── store/         # Zustand state management
│   │   │   ├── styles/        # Global styles
│   │   │   ├── assets/        # Images, icons, fonts
│   │   │   ├── routes.jsx     # Route configuration
│   │   │   ├── App.jsx        # Root component
│   │   │   └── main.jsx       # Entry point
│   │   ├── package.json
│   │   └── vite.config.js
│   │
│   └── admin/                  # Administrative interface
│       ├── public/
│       ├── src/
│       │   ├── pages/
│       │   ├── components/
│       │   ├── services/
│       │   ├── App.jsx
│       │   └── main.jsx
│       ├── package.json
│       └── vite.config.js
│
├── api/                        # Backend service
│   ├── src/
│   │   ├── config/            # Configuration files
│   │   ├── controllers/       # Business logic
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Express middleware
│   │   ├── utils/             # Helper functions
│   │   ├── app.js             # Express app setup
│   │   └── server.js          # Server entry point
│   └── package.json
│
└── README.md                   # Project documentation
```

### 2.3 Development Environment

- **Customer Web App**: `http://localhost:5173`
- **Admin Panel**: `http://localhost:5174`
- **Backend API**: `http://localhost:5000`

---

## 3. Core Features & Requirements

### 3.1 Authentication & User Management

#### 3.1.1 OTP-Based Login

- **Functionality**: Phone number-based authentication
- **OTP Delivery**: Mock implementation (default OTP: `1234`)
- **Single Entry Point**: All users login through the same interface
- **Role Assignment**: Automatic role display post-KYC and admin verification

#### 3.1.2 User Roles

- **Consumer**: Default role - can shop groceries
- **Farmer**: Can sell produce and hire workers (requires KYC + admin approval)
- **Worker**: Can apply for jobs (requires KYC + admin approval)
- **Admin**: Platform administrator with full access

#### 3.1.3 KYC (Know Your Customer)

- **Document Upload**: Aadhar card + supporting documents
- **Image Upload**: Cloudinary integration
- **Admin Verification Required For**:
  - Selling produce as a farmer
  - Hiring workers as a farmer
  - Applying for jobs as a worker
- **Status Tracking**: Pending → Approved → Active

---

### 3.2 E-Commerce Features

#### 3.2.1 Homepage

- **Banner Carousel**: Seasonal offers and promotions
- **Search Bar**: Global product search
- **Category Navigation**:
  - Vegetables
  - Fruits
  - Grains
  - Dairy Products
- **Featured Products**: Highlighted items
- **Quick Actions**: Add to Cart functionality

#### 3.2.2 Universal Shop

- **Access**: Available to all users regardless of role
- **Product Listing**:
  - Grid/List view toggle
  - Search functionality
  - Category filters
  - Price filters
  - Sort options (price, popularity, newest)
- **Product Details**:
  - High-quality images (source: Unsplash/Pexels for MVP)
  - Price and stock availability
  - Product description
  - Ratings and reviews
  - Seller information (for farmer products)
- **User Reviews**: Basic rating system (1-5 stars)

#### 3.2.3 Shopping Cart

- **Cart Management**:
  - Add/remove items
  - Quantity adjustment
  - Real-time price calculation
  - Save cart for later (logged-in users)
- **Cart Summary**:
  - Subtotal
  - Delivery charges (minimum ₹40, configurable)
  - Total amount

#### 3.2.4 Checkout Process

- **Payment Method**: Cash on Delivery (COD) only
  - _Future Enhancement_: UPI integration planned
- **Delivery Information**:
  - Address capture
  - Phone number verification
  - Delivery time slot selection
- **Order Confirmation**:
  - Mock SMS confirmation
  - Mock email confirmation
  - Order ID generation

#### 3.2.5 Order Management

- **Order Status Flow**:
  1. Pending (Order placed)
  2. Confirmed (Accepted by admin)
  3. Out for Delivery (In transit)
  4. Delivered (Completed)
- **Order History**: Complete order tracking for users
- **Order Details**:
  - Items ordered
  - Prices
  - Delivery address
  - Status updates
  - Invoice download (future)

#### 3.2.6 Dynamic Pricing

- **Admin Control**: Administrators can update product prices anytime
- **Price Updates**: Reflected immediately across the platform
- **Future Enhancement**: Automatic pricing based on market rates

---

### 3.3 Farmer Features

#### 3.3.1 Sell Produce

- **Listing Creation**:
  - Product name and description
  - Category selection
  - Price per unit
  - Stock quantity
  - Harvest date
  - Multiple image upload (Cloudinary)
- **Approval Workflow**:
  - Farmer submits listing
  - Admin reviews and approves
  - Product goes live on marketplace
- **Commission Structure**:
  - KISANGO platform fee: 15-30% (premium commission)
  - Clearly displayed to farmers before listing
- **Inventory Management**: Real-time stock updates

#### 3.3.2 Hire Worker

- **Job Posting**:
  - Work type (harvesting, plowing, irrigation, etc.)
  - Daily/hourly wage
  - Work date and duration
  - Farm location (with map integration)
  - Number of workers needed
  - Job description
- **Application Management**:
  - View worker applications
  - Review worker profiles and ratings
  - Select workers for the job
- **Admin Verification**: Platform verifies suspicious or unusual job postings
- **Platform Fee**: Configurable commission on job transactions
- **Rating System**: Farmers rate workers after job completion

---

### 3.4 Worker Features

#### 3.4.1 Job Discovery

- **Job Listings**:
  - Filter by location, wage, work type
  - Sort by date, wage, distance
  - Clear job details display
- **Application Process**:
  - One-click apply
  - Application status tracking
  - Notification when selected
- **Worker Profile**:
  - Skills and experience
  - Rating history
  - Completed jobs count
  - Profile picture

#### 3.4.2 Worker Rating System

- **Rating Display**: Average rating (1-5 stars)
- **Review History**: Past employer reviews
- **Badge System**: Recognition for top-rated workers (future)

---

### 3.5 Promotional Features

#### 3.5.1 Offers & Discounts

- **Seasonal Campaigns**: Admin-created promotional offers
- **Banner Display**: Prominent homepage placement
- **Discount Types**:
  - Percentage off
  - Flat discount
  - Bundle offers
- **Validity Period**: Start and end dates for offers
- **User Experience**: Similar to Blinkit promotional style

---

### 3.6 Wallet System

#### 3.6.1 KISANGO Wallet

- **Balance Management**: Manual balance adjustment by admin (MVP)
- **Future Enhancements**:
  - UPI integration
  - Auto-recharge
  - Transaction history
- **Use Cases**: Quick checkout, refunds, commission payouts

#### 3.6.2 Referral Program

- **Referral Bonus**: ₹50 credit to both referrer and referee
- **Referral Code**: Unique code per user
- **Tracking**: Monitor referral statistics

---

### 3.7 Customer Support

#### 3.7.1 Support Channels

- **KISANGO Seva Kendra**: Physical support centers
  - Location finder
  - Contact information
- **WhatsApp Integration**: Direct chat button
- **FAQ Section**: Common questions and answers
- **Support Ticket System**: (Future enhancement)

---

## 4. Admin Panel Requirements

### 4.1 Admin Dashboard

- **Overview Metrics**:
  - Total orders (daily, weekly, monthly)
  - Pending approvals count
  - Revenue statistics
  - Active users count
  - Inventory summary
- **Quick Actions**: Navigate to key management sections
- **Alerts**: Notifications for urgent tasks

### 4.2 Product Management

- **Farmer Product Review**:
  - View pending product listings
  - Approve/reject with reason
  - Edit product details (price, title, description, stock)
- **Product Control**:
  - Publish/unpublish products
  - Feature products on homepage
  - Bulk operations
- **Category Management**: Add/edit product categories

### 4.3 Order Management

- **Order List View**: Filterable and searchable
- **Order Status Updates**:
  - Mark as confirmed
  - Assign delivery status
  - Mark as delivered
- **Order Details**: Complete order information
- **Future**: Assign delivery person

### 4.4 Job Management

- **Job Listings Review**:
  - View all farmer job postings
  - Approve/reject suspicious jobs
  - Monitor job completion
- **Worker Applications**:
  - View applications per job
  - Assist in worker-farmer matching
- **Job Analytics**: Active jobs, completion rates

### 4.5 Worker Management

- **KYC Verification**:
  - Review worker documents
  - Approve/reject profiles
  - Request additional information
- **Worker Profiles**: View complete worker information
- **Rating Monitoring**: Track worker performance
- **Suspend/Activate**: Manage worker account status

### 4.6 Offer Management

- **Create Offers**:
  - Upload banner images
  - Set discount percentage/amount
  - Define start and end dates
  - Select applicable products/categories
- **Active Offers**: Monitor ongoing campaigns
- **Performance Tracking**: Offer redemption statistics

### 4.7 Reports & Analytics

- **Sales Reports**:
  - Daily sales summary
  - Revenue breakdown by category
  - Top-selling products
- **User Activity**:
  - New registrations
  - Active users
  - User retention metrics
- **Job Activity Stats**:
  - Jobs posted vs completed
  - Average wages
  - Popular work types
- **Export Options**: Download reports as CSV/PDF

---

## 5. API Specifications

### 5.1 Authentication Endpoints

#### POST `/auth/send-otp`

- **Purpose**: Initiate OTP-based login
- **Request**: `{ phone: string }`
- **Response**: `{ success: boolean, message: string }`
- **Mock Behavior**: Always returns success

#### POST `/auth/verify`

- **Purpose**: Verify OTP and authenticate user
- **Request**: `{ phone: string, otp: string }`
- **Response**: `{ token: string, user: object }`
- **Mock Behavior**: Accepts OTP `1234`

#### POST `/auth/admin-login`

- **Purpose**: Admin authentication
- **Request**: `{ username: string, password: string }`
- **Response**: `{ token: string, admin: object }`

### 5.2 User Endpoints

#### GET `/users/me`

- **Purpose**: Get current user profile
- **Auth**: Required
- **Response**: `{ user: object }`

#### POST `/users/kyc`

- **Purpose**: Submit KYC documents
- **Auth**: Required
- **Request**: `multipart/form-data` with files
- **Response**: `{ success: boolean, kycId: string }`

### 5.3 Product Endpoints

#### GET `/products`

- **Purpose**: List all products
- **Query Params**: `category`, `search`, `sort`, `page`, `limit`
- **Response**: `{ products: array, total: number, page: number }`

#### POST `/products`

- **Purpose**: Create product (farmers)
- **Auth**: Required (Farmer role)
- **Request**: `multipart/form-data`
- **Response**: `{ product: object }`

#### PATCH `/products/:id`

- **Purpose**: Update product
- **Auth**: Required
- **Response**: `{ product: object }`

#### DELETE `/products/:id`

- **Purpose**: Delete product
- **Auth**: Required
- **Response**: `{ success: boolean }`

### 5.4 Order Endpoints

#### POST `/orders`

- **Purpose**: Place new order
- **Auth**: Required
- **Request**: `{ items: array, deliveryAddress: object }`
- **Response**: `{ order: object }`

#### GET `/orders/my`

- **Purpose**: Get user's order history
- **Auth**: Required
- **Response**: `{ orders: array }`

### 5.5 Job Endpoints

#### GET `/jobs`

- **Purpose**: List all jobs
- **Query Params**: `location`, `workType`, `minWage`, `page`, `limit`
- **Response**: `{ jobs: array, total: number }`

#### POST `/jobs`

- **Purpose**: Create job posting (farmers)
- **Auth**: Required (Farmer role)
- **Request**: `{ workType, wage, date, location, description }`
- **Response**: `{ job: object }`

#### POST `/jobs/:id/apply`

- **Purpose**: Apply for a job (workers)
- **Auth**: Required (Worker role)
- **Response**: `{ application: object }`

### 5.6 Offer Endpoints

#### GET `/offers`

- **Purpose**: Get active offers
- **Response**: `{ offers: array }`

#### POST `/offers`

- **Purpose**: Create offer (admin)
- **Auth**: Required (Admin role)
- **Request**: `multipart/form-data`
- **Response**: `{ offer: object }`

### 5.7 Admin Endpoints

#### PATCH `/admin/products/:id/toggle`

- **Purpose**: Publish/unpublish product
- **Auth**: Required (Admin role)
- **Response**: `{ product: object }`

#### PATCH `/admin/orders/:id/status`

- **Purpose**: Update order status
- **Auth**: Required (Admin role)
- **Request**: `{ status: string }`
- **Response**: `{ order: object }`

#### GET `/admin/reports`

- **Purpose**: Get analytics data
- **Auth**: Required (Admin role)
- **Query Params**: `type`, `startDate`, `endDate`
- **Response**: `{ data: object }`

---

## 6. User Journey Flows

### 6.1 Consumer Shopping Flow

```
Login/Register
  ↓
Homepage (Browse Categories)
  ↓
Search/Filter Products
  ↓
Product Detail Page
  ↓
Add to Cart
  ↓
Review Cart
  ↓
Checkout (Enter Delivery Details)
  ↓
Place Order (COD)
  ↓
Order Confirmation (SMS/Email)
  ↓
Track Order Status
  ↓
Order Delivered
  ↓
Order History & Review
```

### 6.2 Farmer Selling Flow

```
Login/Register
  ↓
Complete KYC (Upload Documents)
  ↓
Admin Verifies KYC
  ↓
Navigate to "Sell Produce"
  ↓
Upload Product Details & Images
  ↓
Submit for Approval
  ↓
Admin Reviews & Approves
  ↓
Product Goes Live
  ↓
Consumer Purchases
  ↓
COD Payment Received
  ↓
Commission Calculated & Deducted
  ↓
Earnings Credited to Wallet
```

### 6.3 Hiring Worker Flow

```
Farmer Login
  ↓
Navigate to "Hire Worker"
  ↓
Post Job Details (Type, Wage, Date, Location)
  ↓
Job Published
  ↓
Workers View & Apply
  ↓
Admin Verifies Applications
  ↓
Farmer Reviews Applicants
  ↓
Farmer Selects Worker(s)
  ↓
Worker Completes Job
  ↓
Farmer Rates Worker
  ↓
Payment Processed
```

### 6.4 Worker Job Search Flow

```
Worker Login
  ↓
Complete KYC
  ↓
Admin Verifies KYC
  ↓
Navigate to "Find Jobs"
  ↓
Browse Available Jobs
  ↓
Filter by Location/Wage/Type
  ↓
Apply for Job
  ↓
Wait for Farmer Selection
  ↓
Get Hired Notification
  ↓
Complete Job
  ↓
Receive Rating
  ↓
Payment Received
```

---

## 7. Implementation Guidelines

### 7.1 Code Quality Standards

- **Documentation**: Clear comments in all code files
- **Naming Conventions**: Consistent and descriptive
- **Error Handling**: Comprehensive try-catch blocks
- **Validation**: Input validation on both frontend and backend
- **Security**: JWT implementation, input sanitization

### 7.2 Deliverables

✅ Complete folder structure as specified  
✅ All frontend pages and reusable components  
✅ All backend models, controllers, and routes  
✅ Admin panel with all management features  
✅ Tailwind CSS styling (responsive)  
✅ Fully functional CRUD APIs  
✅ Mock OTP system  
✅ Mock SMS/Email notification functions  
✅ Cloudinary file upload integration  
✅ Comprehensive README with setup instructions

### 7.3 Testing Requirements

- **Manual Testing**: All user flows should be manually testable
- **API Testing**: Provide Postman collection or similar
- **Error Scenarios**: Handle edge cases gracefully
- **Responsive Design**: Test on mobile, tablet, and desktop views

### 7.4 Documentation Requirements

**README.md should include**:

- Project overview
- Prerequisites (Node.js version, MongoDB, etc.)
- Installation steps
- Environment variables setup
- How to run each application (web, admin, API)
- API endpoint documentation
- Default admin credentials
- Known limitations
- Future enhancements

---

## 8. Non-Functional Requirements

### 8.1 Performance

- Page load time: < 3 seconds
- API response time: < 500ms for most requests
- Image optimization via Cloudinary

### 8.2 Security

- JWT token expiration
- Password hashing (for admin)
- File upload validation
- XSS protection
- CORS configuration

### 8.3 Scalability

- Modular architecture for easy feature additions
- Database indexing on frequently queried fields
- Pagination for large data sets

### 8.4 Usability

- Intuitive UI/UX
- Mobile-responsive design
- Multi-language support (English, Marathi, Hindi)
- Accessible to users with basic digital literacy

---

## 9. Out of Scope (Current Phase)

The following features are NOT included in this MVP but may be considered for future phases:

- ❌ Land leasing functionality
- ❌ Real-time UPI/payment gateway integration
- ❌ Automated delivery person assignment
- ❌ Advanced analytics and AI-based recommendations
- ❌ Mobile native applications (iOS/Android)
- ❌ Real SMS/Email service integration
- ❌ Automatic market-based pricing
- ❌ Video KYC
- ❌ Live chat support
- ❌ Geolocation-based tracking
- ❌ Advanced inventory forecasting

---

## 10. Success Criteria

The project will be considered successfully delivered when:

1. ✅ All three applications (Web, Admin, API) run without errors
2. ✅ All user flows are complete and functional
3. ✅ Admin can manage all platform operations
4. ✅ Mock authentication works as specified
5. ✅ File uploads function correctly
6. ✅ Responsive design works on common devices
7. ✅ Code is well-commented and maintainable
8. ✅ README allows new developers to set up the project independently

---

## 11. Project Timeline & Phases

### Phase 1: MVP Development (Current)

Focus on core marketplace functionality with basic job posting and worker hiring features.

### Phase 2: UI/UX Polish

Refinement of user interface, animations, and user experience improvements.

### Phase 3: Integration

Real payment gateway, SMS/Email services, and advanced features.

---

## 12. Support & Maintenance

**Post-Delivery Support**:

- Bug fixes for critical issues
- Documentation updates
- Minor clarifications

**Future Enhancements**: To be discussed and scoped separately.

---

**Document Version**: 2.0  
**Last Updated**: November 13, 2025  
**Prepared For**: KISANGO Platform Development  
**Status**: Ready for Implementation

---

## Appendix: Quick Reference

### Default Credentials

- **Mock OTP**: `1234`
- **Admin Login**: To be defined in environment variables

### Port Configuration

- Web App: `5173`
- Admin Panel: `5174`
- Backend API: `5000`

### Key Dependencies

- React: ^18.0.0
- Node.js: ^18.0.0
- MongoDB: ^6.0.0
- Express: ^4.18.0
- Tailwind CSS: ^3.0.0

---

_This document serves as the single source of truth for KISANGO platform development. All implementation should strictly adhere to these specifications._
