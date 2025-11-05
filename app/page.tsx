import { Suspense } from 'react'
import { AddNoteForm } from '@/components/add-note-form'
import { Notes } from '@/components/notes'
import NotesLoading from '@/components/notes-loading'

export default function Home() {
  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Next.js 15 + RSC Demo 🚀
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Featuring <span className="font-semibold text-blue-600">Server Components</span>,{' '}
            <span className="font-semibold text-purple-600">Server Actions</span>,{' '}
            <span className="font-semibold text-green-600">Optimistic UI</span>, and{' '}
            <span className="font-semibold text-orange-600">Streaming with Suspense</span>
          </p>
          <div className="flex gap-3 justify-center mt-4 text-sm">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
              ⚡ Turbopack
            </span>
            <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full font-medium">
              🗄️ Prisma + PostgreSQL
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full font-medium">
              ⚛️ React 19 RC
            </span>
          </div>
        </header>

        {/* Add Note Form */}
        <AddNoteForm />

        {/* Notes List with Suspense for Streaming */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Notes</h2>
          <Suspense fallback={<NotesLoading />}>
            <Notes />
          </Suspense>
        </div>

        {/* Feature Highlights */}
        <section className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">🎯 What&apos;s Demonstrated</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-lg text-blue-600 mb-2">Server Components</h4>
              <p className="text-gray-600 text-sm">
                Notes are fetched on the server with zero client-side JavaScript. Better performance and SEO.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg text-purple-600 mb-2">Server Actions</h4>
              <p className="text-gray-600 text-sm">
                CRUD operations run directly on the server. No API routes needed - just call functions!
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg text-green-600 mb-2">Optimistic UI</h4>
              <p className="text-gray-600 text-sm">
                UI updates instantly before server confirmation using React&apos;s useOptimistic hook.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg text-orange-600 mb-2">Streaming with Suspense</h4>
              <p className="text-gray-600 text-sm">
                Components stream in as they&apos;re ready. Notice the loading skeleton while notes fetch.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
