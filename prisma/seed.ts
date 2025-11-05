import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.note.deleteMany()

  // Create sample notes
  const notes = await Promise.all([
    prisma.note.create({
      data: {
        title: 'Welcome to Next.js 15! 🚀',
        content: 'This demo showcases React Server Components, Server Actions, and streaming UI with Suspense boundaries. Try adding, editing, and completing notes!',
        completed: false,
      },
    }),
    prisma.note.create({
      data: {
        title: 'Server Actions',
        content: 'All CRUD operations use Server Actions - no API routes needed! Actions run on the server and automatically revalidate the UI.',
        completed: false,
      },
    }),
    prisma.note.create({
      data: {
        title: 'Optimistic Updates',
        content: 'Notice how the UI updates instantly when you toggle completion or delete notes? That\'s optimistic UI using React\'s useOptimistic hook.',
        completed: false,
      },
    }),
    prisma.note.create({
      data: {
        title: 'Streaming with Suspense',
        content: 'The notes list streams in with a loading skeleton. Check out the Suspense boundaries wrapping different sections!',
        completed: true,
      },
    }),
    prisma.note.create({
      data: {
        title: 'Turbopack Enabled ⚡',
        content: 'This project uses Turbopack for blazing-fast development builds. Much faster than webpack!',
        completed: true,
      },
    }),
  ])

  console.log(`✅ Seeded ${notes.length} notes`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
