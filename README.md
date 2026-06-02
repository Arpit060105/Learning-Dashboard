# Next-Gen Learning Dashboard

A modern student learning dashboard built as part of the Frontend Intern Challenge.

## Features

* Responsive Bento Grid Layout
* Dark Theme UI
* Supabase Database Integration
* Server Component Data Fetching
* Framer Motion Animations
* Animated Progress Bars
* Loading Skeletons
* Error Handling
* Mobile, Tablet, and Desktop Support

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Supabase
* Framer Motion
* Lucide React

## Architecture Decisions

### Server Components

Course data is fetched using Next.js Server Components to improve performance and keep database operations on the server.

### Component Structure

The application is divided into reusable components:

* Sidebar
* HeroTile
* ActivityTile
* CourseGrid
* CourseCard

This improves maintainability and scalability.

### Loading States

React Suspense and loading skeletons are used while course data is being fetched.

### Error Handling

Graceful error messages are displayed if the Supabase request fails.

## Setup Instructions

1. Clone the repository

```bash
git clone <repository-url>
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env.local` file

```env
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

4. Run locally

```bash
npm run dev
```

## Challenges Faced

* Implementing Server Component data fetching with Supabase
* Creating responsive Bento Grid layouts
* Building smooth Framer Motion animations without layout shifts
* Handling loading and error states cleanly
