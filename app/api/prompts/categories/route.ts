import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET unique categories
export async function GET() {
  try {
    const prompts = await prisma.prompt.findMany({
      select: { category: true },
    })

    const categories = Array.from(new Set(prompts.map((p) => p.category)))
      .filter(Boolean)
      .sort()

    return NextResponse.json(categories)
  } catch (error) {
    console.error('Error fetching categories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    )
  }
}
