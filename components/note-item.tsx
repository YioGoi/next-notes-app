'use client'

import type { Note } from '@/lib/types'

type Props = {
  note: Note
  onToggle: (id: string, completed: boolean) => void
  onDelete: (id: string) => void
  isPending: boolean
}

export function NoteItem({ note, onToggle, onDelete, isPending }: Props) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md p-6 transition-all duration-300 hover:shadow-lg animate-slide-up ${
        isPending ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3
          className={`text-xl font-semibold ${
            note.completed ? 'line-through text-gray-400' : 'text-gray-800'
          }`}
        >
          {note.title}
        </h3>
        <input
          type="checkbox"
          checked={note.completed}
          onChange={(e) => onToggle(note.id, e.target.checked)}
          className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        />
      </div>
      
      <p className={`text-gray-600 mb-4 ${note.completed ? 'text-gray-400' : ''}`}>
        {note.content}
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            note.completed 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {note.completed ? '✓ Completed' : '⏳ Pending'}
          </span>
        </div>
        
        <button
          onClick={() => onDelete(note.id)}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded transition-colors"
          disabled={isPending}
        >
          Delete
        </button>
      </div>
      
      <div className="mt-3 text-xs text-gray-400">
        Created: {new Date(note.createdAt).toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric' 
        })}
      </div>
    </div>
  )
}
