# Quick Start Guide - Laboratory Test Catalogue

## Prerequisites
- Node.js 18+ installed
- PostgreSQL installed and running
- npm package manager

## Setup (5 minutes)

### 1. Install Dependencies
```bash
cd lab-tests-app
npm install
```

### 2. Create Database
Open PostgreSQL and run:
```sql
CREATE DATABASE lab_tests_db;
```

### 3. Configure Environment
Update `.env` file with your PostgreSQL credentials:
```
DATABASE_URL="postgresql://YOUR_USERNAME:YOUR_PASSWORD@localhost:5432/lab_tests_db"
```

### 4. Initialize Database
```bash
npm run db:push
```

### 5. Seed Data
```bash
npm run db:seed
```

### 6. Start Development Server
```bash
npm run dev
```

### 7. Open Browser
Navigate to: http://localhost:3000

## What You'll See

### Home Page (http://localhost:3000)
- Table showing all 8 lab tests
- "Add New Test" button in top right
- "View Details" link for each test

### Test Details Page
- Click "View Details" on any test
- See complete information
- Navigate back with "Back to all tests" link

### Add Test Page
- Click "Add New Test" button
- Fill in the form (fields with * are required)
- Submit to create new test
- Automatically redirected to home page

## API Testing

### List All Tests
```bash
curl http://localhost:3000/api/lab-tests
```

### Get Test by ID
```bash
curl http://localhost:3000/api/lab-tests/[copy-id-from-database]
```

### Get Test by Code
```bash
curl http://localhost:3000/api/lab-tests/code/TSH
```

### Create New Test
```bash
curl -X POST http://localhost:3000/api/lab-tests \
  -H "Content-Type: application/json" \
  -d '{
    "groupTests": "Hormone",
    "testGroup": "Thyroid function test",
    "testName": "New Test",
    "testCode": "NT",
    "sampleType": "Serum"
  }'
```

## Useful Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:push      # Update database schema
npm run db:seed      # Re-seed database
npm run db:studio    # Open database GUI
npm run lint         # Run linter
```

## Database GUI (Optional)

To view and edit the database visually:
```bash
npm run db:studio
```
Then open: https://local.drizzle.studio

## Troubleshooting

### Database Connection Error
- Check PostgreSQL is running
- Verify DATABASE_URL in .env is correct
- Make sure database `lab_tests_db` exists

### Port Already in Use
- Next.js uses port 3000 by default
- Stop other services on port 3000, or
- Run: `npm run dev -- -p 3001` for different port

### Seed Already Ran
- If you see "duplicate key" errors, the data is already seeded
- To re-seed: delete all rows from `lab_tests` table first

## File Structure Quick Reference

```
src/
├── app/
│   ├── api/lab-tests/        # API endpoints
│   ├── test/[id]/            # Test details page
│   ├── add-test/             # Add test form
│   └── page.tsx              # Home page
└── db/
    ├── schema.ts             # Database schema
    ├── index.ts              # DB connection
    └── seed.ts               # Seed data
```

## Next Steps

1. Explore the code in `src/` directory
2. Try adding a new test through the UI
3. Check the API responses
4. Modify the seed data in `src/db/seed.ts`
5. Add your own fields to the schema

## Assignment Completion

✅ All tasks completed:
- Task 1: Project Setup
- Task 2: Database Schema
- Task 3a: Seed Data (8 tests)
- Task 4: API Layer (4 endpoints)
- Task 5: UI (3 pages)
- Task 6: Type Safety & Code Quality

For detailed information, see `IMPLEMENTATION_SUMMARY.md`
