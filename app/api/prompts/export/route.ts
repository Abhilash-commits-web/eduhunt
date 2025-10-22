import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Export all prompts as JSON
export async function GET() {
  try {
    const prompts = await prisma.prompt.findMany({
      orderBy: { createdAt: 'desc' },
    })

    const exportData = {
      version: '1.0',
      exportDate: new Date().toISOString(),
      promptCount: prompts.length,
      prompts: prompts,
    }

    return NextResponse.json(exportData, {
      headers: {
        'Content-Disposition': `attachment; filename="prompts-backup-${Date.now()}.json"`,
      },
    })
  } catch (error) {
    console.error('Error exporting prompts:', error)
    return NextResponse.json(
      { error: 'Failed to export prompts' },
      { status: 500 }
    )
  }
}
