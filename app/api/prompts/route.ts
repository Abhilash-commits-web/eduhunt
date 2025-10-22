import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET all prompts with optional search and filters
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const tag = searchParams.get('tag')
    const favorite = searchParams.get('favorite')

    // Build query conditions
    const where: any = {}

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { promptText: { contains: search, mode: 'insensitive' } },
        { tags: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (category && category !== 'all') {
      where.category = category
    }

    if (tag) {
      where.tags = { contains: tag }
    }

    if (favorite === 'true') {
      where.isFavorite = true
    }

    const prompts = await prisma.prompt.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
    })

    return NextResponse.json(prompts)
  } catch (error) {
    console.error('Error fetching prompts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch prompts' },
      { status: 500 }
    )
  }
}

// POST - Create a new prompt
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const prompt = await prisma.prompt.create({
      data: {
        title: body.title,
        description: body.description || null,
        category: body.category,
        tags: body.tags,
        modelType: body.modelType,
        promptText: body.promptText,
        notes: body.notes || null,
        isFavorite: body.isFavorite || false,
      },
    })

    return NextResponse.json(prompt, { status: 201 })
  } catch (error) {
    console.error('Error creating prompt:', error)
    return NextResponse.json(
      { error: 'Failed to create prompt' },
      { status: 500 }
    )
  }
}
