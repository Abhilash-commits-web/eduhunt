import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Import prompts from JSON
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompts, mode = 'merge' } = body // mode: 'merge' or 'replace'

    if (!Array.isArray(prompts)) {
      return NextResponse.json(
        { error: 'Invalid import data: prompts must be an array' },
        { status: 400 }
      )
    }

    // If replace mode, clear existing data
    if (mode === 'replace') {
      await prisma.prompt.deleteMany()
    }

    // Import prompts
    const imported = []
    for (const promptData of prompts) {
      // Skip if ID exists in merge mode
      if (mode === 'merge') {
        const existing = await prisma.prompt.findUnique({
          where: { id: promptData.id },
        })
        if (existing) continue
      }

      const prompt = await prisma.prompt.create({
        data: {
          title: promptData.title,
          description: promptData.description,
          category: promptData.category,
          tags: promptData.tags,
          modelType: promptData.modelType,
          promptText: promptData.promptText,
          notes: promptData.notes,
          isFavorite: promptData.isFavorite || false,
        },
      })
      imported.push(prompt)
    }

    return NextResponse.json({
      message: `Successfully imported ${imported.length} prompts`,
      imported: imported.length,
      total: prompts.length,
    })
  } catch (error) {
    console.error('Error importing prompts:', error)
    return NextResponse.json(
      { error: 'Failed to import prompts' },
      { status: 500 }
    )
  }
}
