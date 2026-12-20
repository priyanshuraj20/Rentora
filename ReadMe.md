# Rentora — Peer-to-Peer Rental Marketplace

> A full-stack peer-to-peer rental marketplace built with **Node.js, Express.js, React, MongoDB, Redis, BullMQ, Socket.IO, Elasticsearch, and Razorpay**.

[![Stack](https://img.shields.io/badge/Stack-Node.js%20%7C%20Express.js%20%7C%20React%20%7C%20MongoDB%20%7C%20Redis-orange?style=flat-square)](https://github.com/priyanshuraj20/Rentora)
[![Queues](https://img.shields.io/badge/Queues-BullMQ%20%2B%20Redis-red?style=flat-square)](https://github.com/priyanshuraj20/Rentora)
[![Search](https://img.shields.io/badge/Search-Elasticsearch%20%2B%20MongoDB%20Geo-green?style=flat-square)](https://github.com/priyanshuraj20/Rentora)
[![Payments](https://img.shields.io/badge/Payments-Razorpay-blue?style=flat-square)](https://github.com/priyanshuraj20/Rentora)
[![Realtime](https://img.shields.io/badge/Realtime-Socket.IO-purple?style=flat-square)](https://github.com/priyanshuraj20/Rentora)

---

## Problem & Solution

| Problem | How Rentora Solves It |
|---|---|
| **No local discovery for idle items** | Location-aware search powered by **Elasticsearch** with automatic **MongoDB `2dsphere`** geolocation & regex fallback. |
| **Double-booking & race conditions** | Overlapping date conflict checks and **MongoDB transactions** when approving requests. |
| **Slow blocking API requests** | **BullMQ + Redis** background workers handle emails/OTPs, search index sync, and scheduled 3-day media cleanup. |
| **Auth, CSRF & payment security risks** | **JWT** HTTP-only cookies, **Redis** token blacklisting, **Google OAuth 2.0**, **RBAC**, **CSRF** guard, plus **payment replay** and **IDOR** fixes. |

---

## Core Features

| Area | What It Does |
|---|---|
| **Marketplace & Discovery** | Owner item listings, Renter booking lifecycle (`PENDING -> APPROVED -> CONFIRMED -> ONGOING -> COMPLETED`), radius/city search, and **Socket.IO** real-time chat. |
| **Payments & Pricing** | **Razorpay** checkout, HMAC-SHA256 signature verification, order-to-booking binding (replay protection), server-side `10%/90%` fee calculation, and deposit refunds. |
| **Async Background Jobs** | **BullMQ + Redis** queues for email delivery, scheduled booking status updates, Elasticsearch sync, and 3-day delayed Cloudinary media cleanup. |
| **Auth & Security** | Email/OTP + **Google OAuth 2.0** login, `15m`/`7d` JWT cookies, Redis token blacklist on logout, RBAC, double-submit CSRF (`timingSafeEqual`), rate limiting, and IDOR checks. |

---

## System Architecture

```mermaid
flowchart TD
    Client["1. Client Layer: React Frontend (Owner & Renter) + Socket.IO"] -->|"HTTPS / WSS"| Middleware["2. Middleware Layer: Helmet, CORS, Rate Limit, CSRF, JWT + Redis Blacklist"]
    Middleware --> Controller["3. Controller Layer: Routes + Zod Validation"]
    Controller --> Service["4. Service Layer: Auth/OAuth, Explore, Booking, Payment Logic"]
    Service --> Data["5. Data & External Layer: MongoDB, Redis, Elasticsearch, Razorpay, Cloudinary"]
    Service -->|"Async Jobs"| Queue["Background Workers: BullMQ (Email, Search Sync, Booking Status, 3-Day Media Cleanup)"]
    Queue --> Data
```

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Backend** | Node.js, Express.js, Mongoose, Zod, Winston, Sentry |
| **Database & Cache** | MongoDB (`2dsphere`), Redis (`ioredis`), Elasticsearch |
| **Queues & Realtime** | BullMQ, Socket.IO |
| **Auth & Payments** | JWT, Google OAuth 2.0 (Passport), Bcrypt, Razorpay API |
| **Frontend** | React, Vite, Tailwind CSS, React Router |
| **Media & Email** | Cloudinary, Resend / Nodemailer |

---

## Quick Start

```bash
# 1. Clone & install
git clone https://github.com/priyanshuraj20/Rentora.git
cd Rentora
cd backend && npm install
cd ../frontend && npm install
```

Configure `backend/.env` (`PORT`, `MONGO_URI`, `REDIS_URL`, `CLIENT_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `CLOUDINARY_*`, optional `ELASTIC_*`, `GOOGLE_*`, `SENTRY_DSN`) and `frontend/.env` (`VITE_BACKEND_URL`, `VITE_RAZORPAY_KEY_ID`).

```bash
# 2. Run locally
cd backend && npm run dev
cd frontend && npm run dev
```

---

## License

MIT License — Built by [Priyanshu Raj](https://github.com/priyanshuraj20).
