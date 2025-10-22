'use client'

import { useState, useEffect } from 'react'
import { Plus, Download, Upload, Database } from 'lucide-react'
import SearchBar from '@/components/SearchBar'
import FilterBar from '@/components/FilterBar'
import PromptCard from '@/components/PromptCard'
import PromptForm from '@/components/PromptForm'
import { Prompt, PromptFormData } from '@/types'

export default function Home() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [filteredPrompts, setFilteredPrompts] = useState<Prompt[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null)
  const [loading, setLoading] = useState(true)

  // Fetch prompts
  const fetchPrompts = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (searchQuery) params.append('search', searchQuery)
      if (selectedCategory !== 'all') params.append('category', selectedCategory)
      if (showFavoritesOnly) params.append('favorite', 'true')

      const response = await fetch(`/api/prompts?${params}`)
      const data = await response.json()
      setPrompts(data)
      setFilteredPrompts(data)
    } catch (error) {
      console.error('Error fetching prompts:', error)
    } finally {
      setLoading(false)
    }
  }

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/prompts/categories')
      const data = await response.json()
      setCategories(data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  useEffect(() => {
    fetchPrompts()
    fetchCategories()
  }, [searchQuery, selectedCategory, showFavoritesOnly])

  // Create or update prompt
  const handleSavePrompt = async (formData: PromptFormData) => {
    try {
      const url = editingPrompt ? `/api/prompts/${editingPrompt.id}` : '/api/prompts'
      const method = editingPrompt ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsFormOpen(false)
        setEditingPrompt(null)
        fetchPrompts()
        fetchCategories()
      }
    } catch (error) {
      console.error('Error saving prompt:', error)
    }
  }

  // Delete prompt
  const handleDeletePrompt = async (id: string) => {
    try {
      const response = await fetch(`/api/prompts/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchPrompts()
      }
    } catch (error) {
      console.error('Error deleting prompt:', error)
    }
  }

  // Toggle favorite
  const handleToggleFavorite = async (id: string, isFavorite: boolean) => {
    try {
      const prompt = prompts.find((p) => p.id === id)
      if (!prompt) return

      const response = await fetch(`/api/prompts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...prompt, isFavorite }),
      })

      if (response.ok) {
        fetchPrompts()
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }

  // Export prompts
  const handleExport = async () => {
    try {
      const response = await fetch('/api/prompts/export')
      const data = await response.json()
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `prompts-backup-${Date.now()}.json`
      a.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error exporting prompts:', error)
    }
  }

  // Import prompts
  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      try {
        const text = await file.text()
        const data = JSON.parse(text)

        const response = await fetch('/api/prompts/import', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompts: data.prompts || data,
            mode: 'merge',
          }),
        })

        if (response.ok) {
          const result = await response.json()
          alert(result.message)
          fetchPrompts()
          fetchCategories()
        }
      } catch (error) {
        console.error('Error importing prompts:', error)
        alert('Error importing file. Please check the file format.')
      }
    }
    input.click()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Prompt Database</h1>
                <p className="text-sm text-gray-600">Your local AI prompt organizer</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleImport}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                <Upload className="h-5 w-5" />
                Import
              </button>
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                <Download className="h-5 w-5" />
                Export
              </button>
              <button
                onClick={() => {
                  setEditingPrompt(null)
                  setIsFormOpen(true)
                }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Plus className="h-5 w-5" />
                New Prompt
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterBar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            showFavoritesOnly={showFavoritesOnly}
            onToggleFavorites={() => setShowFavoritesOnly(!showFavoritesOnly)}
          />
        </div>

        {/* Stats */}
        <div className="mb-6 flex items-center gap-4 text-sm text-gray-600">
          <span>
            <strong>{filteredPrompts.length}</strong> prompt{filteredPrompts.length !== 1 ? 's' : ''}
          </span>
          {searchQuery && <span>• Searching for "{searchQuery}"</span>}
          {selectedCategory !== 'all' && <span>• Category: {selectedCategory}</span>}
          {showFavoritesOnly && <span>• Favorites only</span>}
        </div>

        {/* Prompts Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
            <p className="mt-4 text-gray-600">Loading prompts...</p>
          </div>
        ) : filteredPrompts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <Database className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No prompts found</h3>
            <p className="text-gray-600 mb-4">
              {searchQuery || selectedCategory !== 'all' || showFavoritesOnly
                ? 'Try adjusting your filters'
                : 'Get started by creating your first prompt'}
            </p>
            {!searchQuery && selectedCategory === 'all' && !showFavoritesOnly && (
              <button
                onClick={() => {
                  setEditingPrompt(null)
                  setIsFormOpen(true)
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Plus className="h-5 w-5" />
                Create First Prompt
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrompts.map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                onEdit={(p) => {
                  setEditingPrompt(p)
                  setIsFormOpen(true)
                }}
                onDelete={handleDeletePrompt}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}
      </main>

      {/* Form Modal */}
      {isFormOpen && (
        <PromptForm
          prompt={editingPrompt}
          onClose={() => {
            setIsFormOpen(false)
            setEditingPrompt(null)
          }}
          onSave={handleSavePrompt}
        />
      )}
    </div>
  )
}
