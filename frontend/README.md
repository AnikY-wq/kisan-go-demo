# KISANGO Frontend

Frontend application for the KISANGO platform built with React + Vite.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your API URL:
```
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

4. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Features

### Phase 1 (Completed)
- ✅ Admin Panel
  - Dashboard with metrics
  - Product management (approve/reject)
  - Order management
  - Job management
  - KYC management
  - Configuration management

### Phase 2 (In Progress)
- Consumer shopping experience
  - Homepage
  - Product listing
  - Product details
  - Shopping cart
  - Checkout
  - Order history

### Phase 3 (Planned)
- Farmer features
  - KYC upload
  - Product listing
  - Job posting
- Worker features
  - Job browsing
  - Job applications

## Tech Stack

- React 19
- Vite
- React Router v6
- Zustand (State Management)
- Tailwind CSS
- Fetch API (HTTP Client)
