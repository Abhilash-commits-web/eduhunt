'use client'

import { Prompt } from '@/types'
import { Star, Edit2, Trash2, Copy, Tag } from 'lucide-react'
import { useState } from 'react'

interface PromptCardProps {
  prompt: Prompt
  onEdit: (prompt: Prompt) => void
  onDelete: (id: string) => void
  onToggleFavorite: (id: string, isFavorite: boolean) => void
}

export default function PromptCard({ prompt, onEdit, onDelete, onToggleFavorite }: PromptCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.promptText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const tags = prompt.tags.split(',').filter(Boolean)

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{prompt.title}</h3>
          {prompt.description && (
            <p className="text-sm text-gray-600">{prompt.description}</p>
          )}
        </div>
        <button
          onClick={() => onToggleFavorite(prompt.id, !prompt.isFavorite)}
          className="ml-2 p-1 hover:bg-gray-100 rounded transition-colors"
        >
          <Star
            className={`h-5 w-5 ${
              prompt.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
            }`}
          />
        </button>
      </div>

      {/* Metadata */}
      <div className="flex flex-wrap gap-2 mb-3">
        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
          {prompt.category}
        </span>
        <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded">
          {prompt.modelType}
        </span>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
            >
              <Tag className="h-3 w-3" />
              {tag.trim()}
            </span>
          ))}
        </div>
      )}

      {/* Prompt Preview */}
      <div className="mb-4">
        <p className="text-sm text-gray-700 line-clamp-3 bg-gray-50 p-3 rounded border border-gray-200">
          {prompt.promptText}
        </p>
      </div>

      {/* Notes */}
      {prompt.notes && (
        <div className="mb-4 p-2 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-xs text-yellow-800">
            <strong>Note:</strong> {prompt.notes}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-3 border-t border-gray-200">
        <button
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors text-sm font-medium"
        >
          <Copy className="h-4 w-4" />
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <button
          onClick={() => onEdit(prompt)}
          className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors text-sm font-medium"
        >
          <Edit2 className="h-4 w-4" />
          Edit
        </button>
        <button
          onClick={() => {
            if (confirm('Are you sure you want to delete this prompt?')) {
              onDelete(prompt.id)
            }
          }}
          className="flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-700 rounded hover:bg-red-100 transition-colors text-sm font-medium"
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </button>
      </div>

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500">
        Updated: {new Date(prompt.updatedAt).toLocaleDateString()}
      </div>
    </div>
  )
}
