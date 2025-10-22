export interface Prompt {
  id: string
  title: string
  description: string | null
  category: string
  tags: string
  modelType: string
  promptText: string
  notes: string | null
  isFavorite: boolean
  createdAt: Date | string
  updatedAt: Date | string
}

export interface PromptFormData {
  title: string
  description: string
  category: string
  tags: string
  modelType: string
  promptText: string
  notes: string
  isFavorite: boolean
}
