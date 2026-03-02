import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { generateJobDescription, detectBiasedLanguage } from '@/lib/ai/openai'
import { z } from 'zod'

const generateSchema = z.object({
  prompt: z.string().min(1),
  tone: z.enum(['formal', 'casual', 'startup']).optional(),
  includeSkills: z.array(z.string()).optional(),
  experienceLevel: z.enum(['ENTRY', 'MID', 'SENIOR', 'LEAD', 'EXECUTIVE']).optional(),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'TEMPORARY', 'INTERNSHIP', 'FREELANCE']).optional(),
})

// POST /api/templates/job-descriptions/generate - Generate job description with AI
export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = generateSchema.parse(body)

    // Build the enhanced prompt
    let enhancedPrompt = `Create a comprehensive job description for: ${validatedData.prompt}`

    if (validatedData.experienceLevel) {
      enhancedPrompt += `\nExperience Level: ${validatedData.experienceLevel}`
    }

    if (validatedData.employmentType) {
      enhancedPrompt += `\nEmployment Type: ${validatedData.employmentType}`
    }

    if (validatedData.tone) {
      enhancedPrompt += `\nTone: ${validatedData.tone}`
    }

    if (validatedData.includeSkills && validatedData.includeSkills.length > 0) {
      enhancedPrompt += `\nKey Skills: ${validatedData.includeSkills.join(', ')}`
    }

    enhancedPrompt += `\n\nProvide the job description in the following JSON format:
{
  "title": "Job Title",
  "description": "Brief company/role overview",
  "responsibilities": "Bullet points of responsibilities",
  "requirements": "Bullet points of requirements",
  "benefits": "Bullet points of benefits",
  "skills": ["skill1", "skill2", "skill3"]
}`

    // Generate the job description
    const generatedContent = await generateJobDescription(enhancedPrompt)

    // Parse the JSON response
    let jobData
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = generatedContent?.match(/```json\n([\s\S]*?)\n```/) ||
                       generatedContent?.match(/```\n([\s\S]*?)\n```/)
      const jsonStr = jsonMatch ? jsonMatch[1] : generatedContent
      jobData = JSON.parse(jsonStr || '{}')
    } catch (parseError) {
      // If JSON parsing fails, return raw content
      return NextResponse.json({
        content: generatedContent,
        biasAnalysis: null,
      })
    }

    // Run bias detection on the generated content
    const fullText = `${jobData.title || ''} ${jobData.description || ''} ${jobData.responsibilities || ''} ${jobData.requirements || ''}`
    let biasAnalysis = null
    try {
      biasAnalysis = await detectBiasedLanguage(fullText)
    } catch (error) {
      console.error('Error detecting bias:', error)
      // Continue without bias analysis if it fails
    }

    return NextResponse.json({
      ...jobData,
      biasAnalysis,
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }
    console.error('Error generating job description:', error)
    return NextResponse.json(
      { error: 'Failed to generate job description' },
      { status: 500 }
    )
  }
}
