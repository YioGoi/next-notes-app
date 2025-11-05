'use client'

import { useOptimistic, useTransition } from 'react'
import type { Note } from '@/lib/types'
import { toggleNoteCompletion, deleteNote } from '@/app/actions'
import { NoteItem } from '@/components/note-item'

type Props = {
  initialNotes: Note[]
}

type OptimisticAction = 
  | { type: 'toggle'; id: string; completed: boolean }
  | { type: 'delete'; id: string }

export function NotesList({ initialNotes }: Props) {
  const [isPending, startTransition] = useTransition()
  const [optimisticNotes, setOptimisticNotes] = useOptimistic(
    initialNotes,
    (state: Note[], action: OptimisticAction) => {
      if (action.type === 'toggle') {
        return state.map((note) =>
          note.id === action.id
            ? { ...note, completed: action.completed }
            : note
        )
      }
      if (action.type === 'delete') {
        return state.filter((note) => note.id !== action.id)
      }
      return state
    }
  )

  const handleToggle = (id: string, completed: boolean) => {
    startTransition(async () => {
      setOptimisticNotes({ type: 'toggle', id, completed })
      await toggleNoteCompletion(id, completed)
    })
  }

  const handleDelete = (id: string) => {
    startTransition(async () => {
      setOptimisticNotes({ type: 'delete', id })
      await deleteNote(id)
    })
  }

  if (optimisticNotes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No notes yet. Create one to get started! 📝</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {optimisticNotes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onToggle={handleToggle}
          onDelete={handleDelete}
          isPending={isPending}
        />
      ))}
    </div>
  )
}
