# MarketThai - Marketplace Web Application

แพลตฟอร์มซื้อขายสินค้าออนไลน์ สร้างด้วย Next.js, TypeScript, Tailwind CSS และ Prisma

## Features

- **ระบบสมาชิก** — สมัครสมาชิก / เข้าสู่ระบบ
- **สินค้า** — ลงขาย, ค้นหา, กรองตามหมวดหมู่, เรียงตามราคา
- **ตะกร้าสินค้า** — เพิ่ม/ลบ/แก้ไขจำนวน
- **ระบบสั่งซื้อ** — Checkout พร้อมข้อมูลจัดส่ง, รองรับ COD / โอนเงิน / พร้อมเพย์
- **รีวิวสินค้า** — ให้คะแนนและเขียนรีวิว
- **แชท** — สนทนาระหว่างผู้ซื้อและผู้ขาย
- **Responsive** — รองรับทุกขนาดหน้าจอ

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** SQLite (via Prisma ORM + better-sqlite3)
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
# Clone the repo
git clone <repo-url>
cd marketplace

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Run database migrations
npx prisma migrate dev

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login/Register pages
│   ├── api/             # API routes
│   │   ├── auth/        # Auth endpoints
│   │   ├── cart/        # Cart endpoints
│   │   ├── messages/    # Chat endpoints
│   │   ├── orders/      # Order endpoints
│   │   └── products/    # Product endpoints
│   ├── cart/            # Cart page
│   ├── chat/            # Chat page
│   ├── checkout/        # Checkout page
│   ├── orders/          # Orders page
│   ├── products/        # Product listing & detail pages
│   ├── profile/         # Profile page
│   └── sell/            # Sell product page
├── components/          # Shared UI components
├── lib/                 # Utility functions & DB client
└── generated/           # Prisma generated client
```

## Deployment

This project is configured for Vercel deployment. Push to your repo and connect it to Vercel.

> **Note:** For production, consider switching from SQLite to PostgreSQL.
