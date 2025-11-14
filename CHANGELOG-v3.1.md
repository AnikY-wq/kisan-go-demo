# KISANGO Build Prompt - Version 3.1 Update

## Document Version

- **Previous**: v3.0
- **Current**: v3.1
- **Date**: November 13, 2025
- **Status**: Production-Ready Development Blueprint

---

## 📋 Summary of Changes

This update addresses critical business logic clarifications, adds technical specifications, and enhances implementation guidelines based on comprehensive review.

---

## ✅ Changes Implemented

### 1. **Business Rules & Policies** (NEW SECTION)

Added comprehensive policy documentation covering:

#### 1.1 KYC Requirements (CLARIFIED)

- ✅ **Consumers**: No KYC required for browsing and shopping
- ✅ **Farmers**: KYC mandatory to sell products or post jobs
- ✅ **Workers**: KYC mandatory to apply for jobs
- Documents: Aadhar (mandatory) + PAN/Passport/License (optional)
- Approval: Manual review by admin (no auto-approval)

#### 1.2 Product Approval Workflow (NEW)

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
Visible to consumers        Not visible (can edit & resubmit)
```

#### 1.3 Wallet Usage Policy (CLARIFIED)

- Purpose: Platform transactions only (**no cash withdrawals**)
- Credit sources: Referral bonuses, earnings from sales/jobs
- Usage: Pay for orders, job applications
- Balance limits: Min: ₹0, Max: ₹100,000

#### 1.4 Order Management Rules (NEW)

- Real-time stock deduction
- Overselling prevention
- Cancellation before "Out for Delivery" only
- Refund policy: COD (no refund), Online/Wallet (refund to source)

#### 1.5 Commission Structure (DETAILED)

- Product Sales: 20% commission
- Job Postings: 10% commission
- Min/Max: ₹5 - ₹1,000 per transaction
- Auto-calculated and deducted

#### 1.6 Rating System Rules (NEW)

- Who can rate: Consumers (products), Farmers (workers), Workers (farmers/jobs)
- Public average rating displayed
- No editing once submitted
- Requires completed transaction

#### 1.7 Job Application Rules (NEW)

- Unlimited applications allowed
- Auto-close when positions filled
- Cancellation allowed before start date

---

### 2. **Phase 1 Updates**

#### 2.1 Seed Data Enhanced

Added to backend tasks:

- ✅ Seed demo orders (10-15 orders with various statuses)
- ✅ Seed demo users (2-3 consumers, 2 farmers, 2 workers)
- Purpose: Admin can test order management in Phase 1

---

### 3. **Phase 3 Updates - Product Approval Workflow**

#### 3.1 Backend Tasks Added

- ✅ Products default to "pending" status on creation
- ✅ `PATCH /admin/products/:id/approve` - Approve product API
- ✅ `PATCH /admin/products/:id/reject` - Reject with reason API
- ✅ Product status change notifications to farmer

#### 3.2 Frontend Tasks Added

**Admin Panel:**

- ✅ List of pending products
- ✅ Product preview modal
- ✅ Approve/Reject buttons
- ✅ Rejection reason input field
- ✅ Approval confirmation notification

**Farmer Dashboard:**

- ✅ Status badges: Pending/Approved/Rejected
- ✅ Rejection reason display
- ✅ Edit & resubmit functionality for rejected products
- ✅ "Pending Approval" status indicator after submission

**Consumer Experience:**

- ✅ Only approved products visible in listings

#### 3.3 Phase 3 Checklist Updated

Added checklist items:

- KYC only for farmers & workers (not consumers)
- Product approval workflow verification
- Notification system testing
- Resubmission flow testing

---

### 4. **Phase 5 Updates**

#### 4.1 Wallet Deliverable Clarified

Changed from:

> "Functional wallet"

To:

> "Functional wallet (platform transactions only, no withdrawals)"

---

### 5. **Technical Specifications** (NEW SECTION)

Added comprehensive technical guidelines:

#### 5.1 API Standards

- ✅ Standardized response format (success/error/paginated)
- ✅ Complete error code library (40+ error codes)
- ✅ Consistent error handling across all endpoints

**Example Error Codes:**

```javascript
AUTH_TOKEN_MISSING;
AUTH_TOKEN_INVALID;
KYC_NOT_VERIFIED;
INSUFFICIENT_STOCK;
FILE_TOO_LARGE;
RATE_LIMIT_EXCEEDED;
// ... and 30+ more
```

#### 5.2 Pagination Defaults

- Products: 20 per page (max 100)
- Orders: 15 per page (max 50)
- Jobs: 20 per page (max 100)
- Applications: 20 per page (max 50)
- Transactions: 25 per page (max 100)

#### 5.3 File Upload Limits

- **Product Images**: 5MB max, 5 files, JPEG/PNG/WebP
- **Profile Pictures**: 2MB max, 1 file, JPEG/PNG
- **KYC Documents**: 10MB max, 3 files, JPEG/PNG/PDF

#### 5.4 Rate Limiting Rules

- **Auth endpoints**: 5 requests per 15 minutes
- **General API**: 100 requests per 15 minutes
- **File uploads**: 20 uploads per hour
- **Admin endpoints**: 200 requests per 15 minutes

Implementation: `express-rate-limit` middleware

#### 5.5 Performance Targets

- API Response: < 200ms (95th percentile)
- DB Queries: < 100ms (95th percentile)
- Image Upload: < 5s for 5MB
- Page Load: < 2s (FCP)
- Time to Interactive: < 3s

#### 5.6 Security Standards

- Password hashing: bcrypt (10 rounds)
- JWT expiry: 7 days
- HTTPS only in production
- CORS whitelist
- Input sanitization
- Helmet.js for XSS protection

---

### 6. **Deployment Recommendations** (ALREADY PRESENT)

Confirmed deployment section includes:

- ✅ Frontend hosting options (Vercel/Netlify/Cloudflare)
- ✅ Backend hosting options (Railway/Render/DigitalOcean/AWS)
- ✅ Database hosting (MongoDB Atlas)
- ✅ Media storage (Cloudinary)
- ✅ Cost breakdown (~$5-10/month for MVP)
- ✅ CI/CD pipeline example
- ✅ Pre-deployment checklist

---

## 📊 Impact Analysis

### Critical Changes (Implementation Required)

1. **KYC Logic**: Update registration flow to skip KYC for consumers
2. **Product Creation**: Add `isPublished: false` default
3. **Admin Panel**: Build product approval interface
4. **Farmer Dashboard**: Add product status tracking
5. **Consumer Browse**: Filter out unpublished products

### Important Changes (Phase-Specific)

1. **Phase 1**: Add demo order seeding
2. **Phase 3**: Implement complete approval workflow
3. **Phase 5**: Clarify wallet UI (remove withdrawal option)

### Documentation Enhancements

1. **Error Handling**: Standardized error codes for consistency
2. **File Uploads**: Clear size and type limits
3. **API Pagination**: Consistent pagination across endpoints
4. **Rate Limiting**: Protection against abuse

---

## 🎯 What's Still the Same

- Architecture: Two-server (Frontend:5173, Backend:5000)
- Tech Stack: React + Vite + Tailwind / Node.js + Express + MongoDB
- Phasing: Still 6 phases, 9-11 weeks total
- Roles: Consumer, Farmer, Worker, Admin
- Mock Services: SMS, Email, KYC, Payment (extensible)
- Land Leasing: Still removed
- Offers: Still reserved for future

---

## 📝 Action Items for Development Teams

### Backend Team

- [ ] Implement `isPublished` field logic in Product model
- [ ] Create product approval/rejection APIs
- [ ] Add error code constants file
- [ ] Implement rate limiting middleware
- [ ] Add file upload size validation
- [ ] Seed demo orders for Phase 1
- [ ] Update KYC middleware (skip for consumers)

### Frontend Team

- [ ] Build product approval UI in admin panel
- [ ] Add product status badges in farmer dashboard
- [ ] Add rejection reason display
- [ ] Implement edit & resubmit flow
- [ ] Filter unpublished products from consumer views
- [ ] Remove KYC prompts for consumer registration
- [ ] Add proper error message displays (using standardized codes)
- [ ] Remove wallet withdrawal UI

### QA Team

- [ ] Test product approval workflow end-to-end
- [ ] Verify consumers can shop without KYC
- [ ] Verify farmers/workers blocked without KYC
- [ ] Test file upload limits (size & type)
- [ ] Test rate limiting on auth endpoints
- [ ] Verify only approved products visible to consumers
- [ ] Test product resubmission flow

---

## 🔄 Migration from v3.0 to v3.1

### Database Schema Changes

**None** - All changes are logic-based, no schema modifications required.

### Configuration Changes

**None** - Existing config structure remains valid.

### Code Changes Required

1. Product creation: Add `isPublished: false` default
2. Product listing (consumer): Add `isPublished: true` filter
3. KYC middleware: Skip check for consumers on shopping routes
4. Add product approval APIs
5. Add error code constants

---

## ✅ Verification Checklist

Before starting development, verify:

- [x] KYC requirements clear (consumers exempt)
- [x] Product approval workflow documented
- [x] Wallet policy clear (no withdrawals)
- [x] Seed data includes demo orders
- [x] Error codes standardized
- [x] File upload limits specified
- [x] Pagination defaults defined
- [x] Rate limiting rules documented
- [x] Deployment options listed
- [x] Phase 3 includes approval tasks

---

## 📞 Questions or Clarifications?

If any part of v3.1 is unclear:

1. Refer to relevant section in build-prompt-v3.md
2. Check Business Rules & Policies section
3. Review Technical Specifications section
4. Check phase-specific task lists

---

**Next Steps**: Begin Phase 1 development with updated requirements. All critical business logic is now clearly defined and implementation-ready.
