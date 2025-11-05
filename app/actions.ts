'use server'

import { revalidatePath } from 'next/cache'
import prisma from '@/lib/prisma'

export async function createNote(formData: FormData) {
  const title = formData.get('title') as string
  const content = formData.get('content') as string

  if (!title || !content) {
    throw new Error('Title and content are required')
  }

  await prisma.note.create({
    data: {
      title,
      content,
    },
  })

  revalidatePath('/')
}

export async function updateNote(id: string, formData: FormData) {
  const title = formData.get('title') as string
  const content = formData.get('content') as string

  if (!title || !content) {
    throw new Error('Title and content are required')
  }

  await prisma.note.update({
    where: { id },
    data: {
      title,
      content,
    },
  })

  revalidatePath('/')
}

export async function toggleNoteCompletion(id: string, completed: boolean) {
  await prisma.note.update({
    where: { id },
    data: {
      completed,
    },
  })

  revalidatePath('/')
}

export async function deleteNote(id: string) {
  await prisma.note.delete({
    where: { id },
  })

  revalidatePath('/')
}
