# Rentora — Peer-to-Peer Rental Marketplace

> A full-stack peer-to-peer rental marketplace built with **Node.js, Express.js, React, MongoDB, Redis, BullMQ, Socket.IO, Elasticsearch, and Razorpay**.

[![Stack](https://img.shields.io/badge/Stack-Node.js%20%7C%20Express.js%20%7C%20React%20%7C%20MongoDB%20%7C%20Redis-orange?style=flat-square)](https://github.com/priyanshuraj20/Rentora)
[![Queues](https://img.shields.io/badge/Queues-BullMQ%20%2B%20Redis-red?style=flat-square)](https://github.com/priyanshuraj20/Rentora)
[![Search](https://img.shields.io/badge/Search-Elasticsearch%20%2B%20MongoDB-green?style=flat-square)](https://github.com/priyanshuraj20/Rentora)
[![Payments](https://img.shields.io/badge/Payments-Razorpay-blue?style=flat-square)](https://github.com/priyanshuraj20/Rentora)
[![Realtime](https://img.shields.io/badge/Realtime-Socket.IO-purple?style=flat-square)](https://github.com/priyanshuraj20/Rentora)

---

## Problem & Solution

| Problem | How Rentora Solves It |
|---|---|
| **No easy local discovery for idle items** | Location-aware search powered by **Elasticsearch** with automatic **MongoDB** fallback. |
| **Double-booking & race conditions** | Overlapping date conflict checks and **MongoDB transactions** when approving requests. |
| **Slow blocking API requests** | **BullMQ + Redis** background workers handle emails/OTPs, search index sync, and scheduled media cleanup. |
| **Auth, CSRF & payment security risks** | **JWT** HTTP-only cookies, **Redis** token blacklisting, **Google OAuth**, **CSRF** protection, plus **payment replay** and **IDOR** fixes. |

---

## Core Features

| Area | What It Does |
|---|---|
| **Marketplace & Discovery** | Owner item listings, Renter booking lifecycle (`PENDING -> APPROVED -> CONFIRMED -> ONGOING -> COMPLETED`), city/radius search, and **Socket.IO** real-time chat. |
| **Payments & Pricing** | **Razorpay** checkout, signature verification, order-to-booking binding (replay protection), server-side `10%/90%` fee calculation, and deposit refunds. |
| **Async Background Jobs** | **BullMQ + Redis** queues for email delivery, scheduled booking status updates, Elasticsearch sync, and 3-day delayed Cloudinary media cleanup. |
| **Auth & Security** | Email/OTP + **Google OAuth 2.0** login, `15m`/`7d` JWT cookies, Redis token blacklist on logout, role-based access control, CSRF protection, rate limiting, and IDOR checks. |

---

## System Architecture

```mermaid
flowchart TD
    User["User (Owner / Renter)"] --> Frontend["React Frontend + Socket.IO"]
    Frontend -->|"HTTPS / WSS"| Server["Express.js Server (Node.js)"]
    Server --> Auth["Auth & Security (JWT, Redis Blacklist, CSRF, Rate Limit)"]
    Auth --> Controllers["Routes & Controllers (Zod Validation)"]

    Controllers --> AuthSvc["Auth & OAuth Service"]
    Controllers --> ExploreSvc["Search & Location Service"]
    Controllers --> BookingSvc["Booking Service"]
    Controllers --> PaymentSvc["Razorpay Payment Service"]

    AuthSvc --> MongoDB[("MongoDB")]
    AuthSvc --> Redis[("Redis")]
    ExploreSvc --> Elastic[("Elasticsearch")]
    ExploreSvc --> MongoDB
    BookingSvc --> MongoDB
    PaymentSvc --> Razorpay["Razorpay"]
    PaymentSvc --> MongoDB

    BookingSvc -->|"Enqueue Jobs"| Redis
    ExploreSvc -->|"Enqueue Jobs"| Redis
    Redis --> Workers["BullMQ Workers (Email, Search Sync, Booking Status, Media Cleanup)"]
    Workers --> MongoDB
    Workers --> Elastic
    Workers --> Cloudinary["Cloudinary"]
```

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Backend** | Node.js, Express.js, Mongoose, Zod, Winston, Sentry |
| **Database & Cache** | MongoDB, Redis (`ioredis`), Elasticsearch |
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
