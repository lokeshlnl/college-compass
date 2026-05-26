# CollegeCompass

CollegeCompass is a premium, full-stack college discovery platform built to help students discover, compare, and apply to top institutions across India. It provides verified course details, placement records, and user reviews.

---

## 🌟 Key Features

- **College Discovery:** Search and filter colleges by category, location, and name.
- **Detailed Profiles:** View comprehensive college data, including descriptions, established year, and available facilities.
- **Courses & Fees:** Review multi-year tuition costs, course durations, and seat availability.
- **Placement Records:** Access detailed year-by-year placement metrics (Highest Package, Average Package, Top Recruiters).
- **Compare Colleges:** Select up to 3 colleges and compare their features, fees, and placements side-by-side.
- **Authentication & Dashboard:** Secure JWT-based authentication allows users to sign up, log in, and save their favorite colleges to a personalized dashboard.
- **Responsive Premium UI:** Built with Tailwind CSS 4, utilizing glassmorphism, micro-animations, and a fully mobile-responsive design.

---

## 🛠 Tech Stack & Architecture

This project follows **Clean Architecture** principles (Repositories -> Services -> Controllers/Routes) to ensure maintainability and separation of concerns.

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4.
- **Backend:** Next.js API Routes (Serverless), Prisma ORM.
- **Database:** PostgreSQL (with complex relations for Courses, Placements, Reviews, and Users).
- **Authentication:** Custom JWT authentication with HTTP-only secure cookies.
- **Validation:** Zod schemas for robust server and client-side validation.
- **Icons:** Lucide React for consistent, high-quality SVGs.

---

## 📂 Project Structure

```text
college-compass/
├── prisma/
│   ├── schema.prisma       # Database schema and relations
│   └── seed.ts             # Script to seed the DB with 50+ real Indian colleges
├── src/
│   ├── app/                # Next.js 15 App Router (Pages & API routes)
│   │   ├── api/            # Backend API endpoints
│   │   ├── colleges/       # Listing and detail pages
│   │   ├── compare/        # Compare tool
│   │   ├── saved/          # User's saved colleges dashboard
│   │   └── ...
│   ├── components/         # Reusable UI components
│   │   ├── auth/           # Login & Signup forms
│   │   ├── colleges/       # College Cards, Grids, and Filters
│   │   ├── layout/         # Navbar, Footer
│   │   └── common/         # Loaders, Error States, Empty States
│   ├── lib/                # Utility functions (Prisma singleton, JWT, Zod validators)
│   ├── repositories/       # Data Access Layer (Prisma queries)
│   ├── services/           # Business Logic Layer
│   └── types/              # TypeScript interface definitions
└── .env                    # Environment variables (Database credentials)
```

---

## 🚀 How to Run the Project Locally

Follow these steps to get the application running on your local machine.

### Prerequisites
- **Node.js:** v18+ (v20+ recommended)
- **PostgreSQL:** A running PostgreSQL database (local or cloud like Supabase/Neon).

### 1. Configure Environment Variables
Inside the `college-compass` directory, open the `.env` file and replace the placeholder `DATABASE_URL` with your actual PostgreSQL connection string.

```env
DATABASE_URL="postgresql://user:password@localhost:5432/college_compass?schema=public"
JWT_SECRET="your-super-secure-jwt-secret-key-at-least-32-chars"
```

### 2. Install Dependencies
Install all required Node packages:
```bash
npm install
```

### 3. Setup the Database
Push the Prisma schema to your PostgreSQL database to create all tables:
```bash
npx prisma db push
```

### 4. Seed the Database
Populate your database with the initial 50+ real Indian colleges (IITs, IIMs, NITs, AIIMS, etc.), their courses, and placement data:
```bash
npx prisma db seed
```

### 5. Start the Development Server
Run the Next.js development server:
```bash
npm run dev
```

### 6. Access the Application
Open your web browser and navigate to:
**[http://localhost:3000](http://localhost:3000)**

---

## 📝 Usage Guide

1. **Browse:** Start on the Home page to see featured colleges. Use the global search bar to find a specific institution.
2. **Filter:** Go to "Explore" (`/colleges`) to use the sidebar filters. Try filtering by "Engineering" and "Mumbai".
3. **Compare:** Click the "Add to Compare" button on any college card or detail page. Once you have 2 or 3 selected, navigate to the "Compare" page via the top navigation bar to see them side-by-side.
4. **Save:** Create a user account via the "Get Started" button. Once logged in, visit a college's detail page and click "Save College". Access your saved colleges via the "Saved" link in the navigation bar.

---

*Built with passion for students looking to discover their future.*
