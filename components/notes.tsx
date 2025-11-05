import prisma from '@/lib/prisma'
import { NotesList } from './notes-list'
import type { Note } from '@/lib/types'

// Simulate a delay to show streaming/suspense
async function getNotes() {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  
  return prisma.note.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function Notes() {
  const notes = await getNotes()

  // Serialize dates to ISO strings to avoid hydration issues
  const serializedNotes: Note[] = notes.map((note: any) => ({
    ...note,
    createdAt: note.createdAt.toISOString(),
    updatedAt: note.updatedAt.toISOString(),
  }))

  return <NotesList initialNotes={serializedNotes} />
}
