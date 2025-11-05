# Next.js 15 + React Server Components Notes App 🚀

A comprehensive demo showcasing the latest features of **Next.js 15** with **React Server Components (RSC)**, **Server Actions**, **Optimistic UI**, and **Streaming with Suspense**.

## ✨ Features Demonstrated

### 🔵 **React Server Components**
- Notes list rendered entirely on the server
- Zero JavaScript shipped for static content
- Improved performance and SEO

### 🟣 **Server Actions**
- Direct server-side mutations without API routes
- Type-safe database operations
- Automatic revalidation with `revalidatePath`

### 🟢 **Optimistic UI Updates**
- Instant UI feedback using `useOptimistic` hook
- Seamless user experience with immediate visual updates
- Automatic rollback on errors

### 🟠 **Streaming UI with Suspense**
- Progressive rendering with `<Suspense>` boundaries
- Loading skeletons while fetching data
- Improved perceived performance

### ⚡ **Modern Stack**
- **Next.js 15.0.3** - Latest stable release
- **React 19 RC** - Next generation React with new hooks
- **Turbopack** - Blazing fast development builds
- **Prisma** - Type-safe database ORM
- **PostgreSQL** - Robust relational database
- **TypeScript** - Full type safety
- **Tailwind CSS** - Modern utility-first styling

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- PostgreSQL database (local or cloud)
- npm or yarn

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd nextjs-rsc-notes-app

# Install dependencies
npm install
```

### 2. Set Up Database

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/notesdb"
```

**Quick PostgreSQL Setup with Docker:**

```bash
docker run --name postgres-notes -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=notesdb -p 5432:5432 -d postgres
```

### 3. Initialize Database

```bash
# Push schema to database
npm run db:push

# Seed with sample data
npm run db:seed
```

### 4. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your app! 🎉

## 📂 Project Structure

```
.
├── app/
│   ├── actions.ts          # Server Actions for CRUD operations
│   ├── globals.css         # Global styles with Tailwind
│   ├── layout.tsx          # Root layout (Server Component)
│   └── page.tsx            # Home page (Server Component)
├── components/
│   ├── add-note-form.tsx   # Client Component with form handling
│   ├── note-item.tsx       # Client Component for note display
│   ├── notes-list.tsx      # Client Component with optimistic updates
│   ├── notes-loading.tsx   # Loading skeleton
│   └── notes.tsx           # Server Component for data fetching
├── lib/
│   └── prisma.ts           # Prisma client singleton
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Database seeding script
└── ...config files
```

## 🎯 Key Concepts Explained

### Server Components vs Client Components

- **Server Components** (default): Render on server, no JS sent to client
  - `app/page.tsx`, `components/notes.tsx`
- **Client Components** (`'use client'`): Interactive components with hooks
  - `components/add-note-form.tsx`, `components/notes-list.tsx`

### Server Actions

Server Actions are async functions that run on the server. Mark them with `'use server'`:

```typescript
'use server'

export async function createNote(formData: FormData) {
  // This runs on the server
  await prisma.note.create({ ... })
  revalidatePath('/') // Refresh the page data
}
```

### Optimistic UI Pattern

The `useOptimistic` hook lets you update UI immediately:

```typescript
const [optimisticNotes, setOptimisticNotes] = useOptimistic(
  initialNotes,
  (state, action) => {
    // Update state optimistically
    return state.filter(note => note.id !== action.id)
  }
)
```

### Streaming with Suspense

Wrap slow components in Suspense to stream them in:

```typescript
<Suspense fallback={<LoadingSkeleton />}>
  <SlowComponent />
</Suspense>
```

## 🛠️ Available Scripts

```bash
# Development with Turbopack (fast!)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Sync database schema
npm run db:push

# Seed database
npm run db:seed
```

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add `DATABASE_URL` environment variable
4. Deploy!

Vercel will automatically:
- Install dependencies
- Run Prisma generate
- Build with Turbopack
- Deploy to edge network

### Database Options

- **Vercel Postgres**: Integrated PostgreSQL database
- **Supabase**: Open-source Firebase alternative
- **Neon**: Serverless Postgres with instant branching
- **Railway**: Simple infrastructure platform

## 📚 Learn More

- [Next.js 15 Documentation](https://nextjs.org/docs)
- [React Server Components](https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-server-components)
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Turbopack](https://nextjs.org/docs/architecture/turbopack)

## 🤝 Contributing

Feel free to open issues or submit PRs to improve this demo!

## 📝 License

MIT

---

**Built with ❤️ using Next.js 15 and React Server Components**
