'use client'

import { Filter, Star } from 'lucide-react'

interface FilterBarProps {
  categories: string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
  showFavoritesOnly: boolean
  onToggleFavorites: () => void
}

export default function FilterBar({
  categories,
  selectedCategory,
  onCategoryChange,
  showFavoritesOnly,
  onToggleFavorites,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <div className="flex items-center gap-2">
        <Filter className="h-5 w-5 text-gray-600" />
        <span className="text-sm font-medium text-gray-700">Filter:</span>
      </div>

      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
      >
        <option value="all">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <button
        onClick={onToggleFavorites}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          showFavoritesOnly
            ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
            : 'bg-gray-100 text-gray-700 border border-gray-300 hover:bg-gray-200'
        }`}
      >
        <Star className={`h-4 w-4 ${showFavoritesOnly ? 'fill-yellow-500' : ''}`} />
        Favorites Only
      </button>
    </div>
  )
}
