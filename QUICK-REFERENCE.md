# KISANGO v3.1 - Quick Reference Card

## 🚀 Critical Rules to Remember

### 1. KYC REQUIREMENTS ⚠️

```
❌ Consumers     → NO KYC needed (can shop freely)
✅ Farmers       → KYC REQUIRED (to sell/post jobs)
✅ Workers       → KYC REQUIRED (to apply for jobs)
```

### 2. PRODUCT APPROVAL WORKFLOW 🛍️

```
Farmer creates product → isPublished: false (Pending)
                      ↓
              Admin reviews
                      ↓
         Approve ←  →  Reject
              ↓            ↓
    isPublished: true    Can resubmit
              ↓
    Visible to consumers
```

**Key Points:**

- Default: `isPublished: false`
- Consumers see only: `isPublished: true`
- Farmers can edit rejected products and resubmit

### 3. WALLET POLICY 💰

```
✅ Use for: Orders, platform transactions
❌ Cannot: Withdraw cash
📥 Credits from: Sales, referrals, job payments
💵 Limits: ₹0 - ₹100,000
```

---

## 📐 Technical Limits

### File Uploads

```javascript
Product Images:  5MB  (JPEG/PNG/WebP) - Max 5 files
Profile Pic:     2MB  (JPEG/PNG)      - Max 1 file
KYC Documents:   10MB (JPEG/PNG/PDF)  - Max 3 files
```

### Pagination

```javascript
Products:       20/page (max 100)
Orders:         15/page (max 50)
Jobs:           20/page (max 100)
Applications:   20/page (max 50)
Transactions:   25/page (max 100)
```

### Rate Limits

```javascript
Auth (OTP):     5 requests / 15 min
General API:    100 requests / 15 min
File Upload:    20 uploads / hour
Admin API:      200 requests / 15 min
```

---

## 🔑 Error Codes (Most Common)

### Authentication

- `AUTH_TOKEN_MISSING` - No token provided
- `AUTH_TOKEN_INVALID` - Invalid/expired token
- `AUTH_INVALID_OTP` - Wrong OTP

### Authorization

- `RBAC_FORBIDDEN` - No permission
- `KYC_NOT_VERIFIED` - KYC required
- `KYC_PENDING` - KYC under review

### Business Logic

- `INSUFFICIENT_STOCK` - Product out of stock
- `INSUFFICIENT_BALANCE` - Not enough wallet balance
- `PRODUCT_NOT_PUBLISHED` - Product not approved
- `JOB_ALREADY_APPLIED` - Already applied to job
- `JOB_POSITIONS_FILLED` - Job positions full

### Files

- `FILE_TOO_LARGE` - Exceeds size limit
- `FILE_TYPE_INVALID` - Wrong file type

### Rate Limiting

- `RATE_LIMIT_EXCEEDED` - Too many requests

---

## 🎯 Phase 1 Essentials

### Seed Data Required

```
✅ Admin user (credentials in .env)
✅ 8-10 approved products with images
✅ Product categories with banners
✅ Platform configuration
✅ 10-15 demo orders (various statuses)
✅ 2-3 demo consumers
✅ 2 demo farmers
✅ 2 demo workers
```

### Admin Panel Must-Haves

- [ ] Product approval/rejection
- [ ] Order status management
- [ ] KYC approval (farmers & workers only)
- [ ] Dashboard metrics
- [ ] Configuration management

---

## 🔧 API Response Format

### Success

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message"
  }
}
```

### Paginated

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalPages": 5,
    "totalItems": 100
  }
}
```

---

## 📋 Phase 3 Checklist (Product Approval)

### Backend APIs

- [ ] `POST /products` - Create with `isPublished: false`
- [ ] `PATCH /admin/products/:id/approve`
- [ ] `PATCH /admin/products/:id/reject`
- [ ] `GET /products` - Filter by `isPublished` for consumers
- [ ] Notification on approval/rejection

### Frontend (Admin)

- [ ] Pending products list
- [ ] Product preview modal
- [ ] Approve/Reject buttons
- [ ] Rejection reason input

### Frontend (Farmer)

- [ ] Product status badges (Pending/Approved/Rejected)
- [ ] Rejection reason display
- [ ] Edit & resubmit button for rejected
- [ ] "Pending Approval" message after creation

### Frontend (Consumer)

- [ ] Only show `isPublished: true` products
- [ ] No visibility of pending/rejected products

---

## 🚀 Deployment Stack (Recommended)

```
Frontend:    Vercel (Free)
Backend:     Railway ($5-10/month)
Database:    MongoDB Atlas (Free tier)
Media:       Cloudinary (Free tier)
Domain:      Namecheap ($10/year)

Total: ~$5-10/month
```

---

## 📞 Environment Variables (Critical)

### Backend

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kisango
JWT_SECRET=your_secret_here
JWT_EXPIRY=7d

# Mock Services
SMS_MOCK=true
EMAIL_MOCK=true
KYC_MOCK=true
PAYMENT_MOCK=true
OTP_MOCK=true
OTP_DEFAULT=1234

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### Frontend

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_APP_NAME=KISANGO
```

---

## ⚡ Performance Targets

```
API Response:        < 200ms (95th percentile)
DB Queries:          < 100ms (95th percentile)
Image Upload:        < 5s (5MB file)
Page Load (FCP):     < 2s
Time to Interactive: < 3s
```

---

## 🔒 Security Checklist

- [ ] bcrypt password hashing (10 rounds)
- [ ] JWT expiry: 7 days
- [ ] HTTPS only in production
- [ ] CORS whitelist frontend origin
- [ ] Input sanitization (all endpoints)
- [ ] Helmet.js middleware
- [ ] Rate limiting enabled
- [ ] File upload validation

---

## 🎨 UI/UX Notes

### Colors

- Primary: `#4CAF50` (Green)
- Accent: `#FFC107` (Gold)
- Dark: `#333333`
- White: `#FFFFFF`

### Mobile-First

- Design for mobile screens first
- Blinkit-inspired (clean, fast)
- Touch-friendly buttons (min 44x44px)

### Language Support

- English (default)
- Marathi
- Hindi

---

## ✅ Pre-Launch Checklist

### Phase 1

- [ ] Admin can login
- [ ] Admin can manage products (approve/reject)
- [ ] Admin can update order statuses
- [ ] Admin can approve KYC (farmers/workers)
- [ ] Demo orders visible

### Phase 2

- [ ] Consumers can browse without login
- [ ] Consumers can add to cart
- [ ] Checkout with COD works
- [ ] Order history visible

### Phase 3

- [ ] Farmers can register with KYC
- [ ] Farmers can create products (pending status)
- [ ] Farmers see approval status
- [ ] Farmers can resubmit rejected products
- [ ] Only approved products visible to consumers

### Phase 4

- [ ] Workers can register with KYC
- [ ] Workers can browse jobs
- [ ] Workers can apply to jobs
- [ ] Application tracking works

### Phase 5

- [ ] Wallet balance displays
- [ ] Referral code generated
- [ ] Wallet payment works
- [ ] No withdrawal option visible

### Phase 6

- [ ] All 3 languages working
- [ ] Mobile responsive
- [ ] Error messages clear
- [ ] Performance targets met

---

**Print this card and keep it handy during development!**

_Version 3.1 | Updated: November 13, 2025_
