import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Clear existing data
  await prisma.prompt.deleteMany()
  console.log('📝 Cleared existing prompts')

  // Seed data
  const prompts = [
    {
      title: 'Code Review Assistant',
      description: 'A prompt for conducting thorough code reviews',
      category: 'Development',
      tags: 'code-review,programming,best-practices',
      modelType: 'GPT-4',
      promptText: `You are an expert code reviewer. Review the following code for:
1. Code quality and readability
2. Potential bugs or security issues
3. Performance optimizations
4. Best practices adherence
5. Suggestions for improvement

Provide constructive feedback with specific examples.`,
      notes: 'Works great for PR reviews',
      isFavorite: true,
    },
    {
      title: 'Technical Documentation Writer',
      description: 'Generate clear and comprehensive technical documentation',
      category: 'Documentation',
      tags: 'documentation,technical-writing,markdown',
      modelType: 'Claude',
      promptText: `Create comprehensive technical documentation for the following feature/API/component. Include:
- Overview and purpose
- Prerequisites
- Step-by-step usage instructions
- Code examples
- Common pitfalls and troubleshooting
- Best practices

Use clear language and proper markdown formatting.`,
      notes: 'Great for API docs',
      isFavorite: true,
    },
    {
      title: 'SQL Query Generator',
      description: 'Generate optimized SQL queries from natural language',
      category: 'Database',
      tags: 'sql,database,query-optimization',
      modelType: 'GPT-4',
      promptText: `You are a SQL expert. Based on the database schema and requirements provided, generate:
1. An optimized SQL query
2. Explanation of the query logic
3. Index recommendations if applicable
4. Potential performance considerations

Ensure the query follows best practices for the specified database system.`,
      notes: 'Supports PostgreSQL, MySQL, SQLite',
      isFavorite: false,
    },
    {
      title: 'Bug Report Analyzer',
      description: 'Analyze bug reports and suggest debugging approaches',
      category: 'Debugging',
      tags: 'debugging,troubleshooting,analysis',
      modelType: 'Claude',
      promptText: `Analyze the following bug report and provide:
1. Root cause analysis
2. Potential areas to investigate
3. Debugging steps to follow
4. Similar known issues
5. Suggested fixes with code examples

Be methodical and thorough in your analysis.`,
      notes: 'Excellent for triage',
      isFavorite: false,
    },
    {
      title: 'API Design Consultant',
      description: 'Design RESTful APIs following best practices',
      category: 'API Design',
      tags: 'api,rest,design,architecture',
      modelType: 'GPT-4',
      promptText: `Design a RESTful API for the given requirements. Provide:
1. Endpoint structure and naming
2. HTTP methods and status codes
3. Request/response schemas
4. Authentication approach
5. Error handling strategy
6. Versioning strategy
7. Rate limiting considerations

Follow REST best practices and industry standards.`,
      notes: 'Updated for REST best practices 2024',
      isFavorite: true,
    },
    {
      title: 'Test Case Generator',
      description: 'Generate comprehensive test cases for features',
      category: 'Testing',
      tags: 'testing,qa,unit-tests,integration-tests',
      modelType: 'Claude',
      promptText: `Generate comprehensive test cases for the following feature/function:
1. Unit test cases with edge cases
2. Integration test scenarios
3. Expected inputs and outputs
4. Mock data requirements
5. Test coverage considerations

Provide test cases in a clear, structured format suitable for the specified testing framework.`,
      notes: 'Works with Jest, Pytest, JUnit',
      isFavorite: false,
    },
    {
      title: 'Database Schema Designer',
      description: 'Design normalized database schemas',
      category: 'Database',
      tags: 'database,schema,modeling,normalization',
      modelType: 'GPT-4',
      promptText: `Design a normalized database schema for the given requirements. Include:
1. Table definitions with columns and data types
2. Primary and foreign keys
3. Indexes for performance
4. Relationships and cardinality
5. Normalization explanation (which normal form)
6. Sample queries for common operations

Provide the schema in SQL DDL format.`,
      notes: 'Supports multiple database systems',
      isFavorite: false,
    },
    {
      title: 'Performance Optimization Advisor',
      description: 'Analyze and optimize application performance',
      category: 'Performance',
      tags: 'performance,optimization,profiling',
      modelType: 'Claude',
      promptText: `Analyze the following code/system for performance optimization. Provide:
1. Performance bottleneck identification
2. Time/space complexity analysis
3. Optimization strategies with examples
4. Caching opportunities
5. Database query optimization
6. Before/after performance metrics estimation

Focus on practical, measurable improvements.`,
      notes: 'Great for production issues',
      isFavorite: true,
    },
  ]

  for (const prompt of prompts) {
    await prisma.prompt.create({
      data: prompt,
    })
  }

  console.log(`✅ Created ${prompts.length} sample prompts`)
  console.log('🎉 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
