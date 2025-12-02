import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateJobDescription(prompt: string) {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: `You are an expert job description writer. Create professional, inclusive, and engaging job descriptions that attract top talent.

Guidelines:
- Use clear, concise language
- Avoid biased language (age, gender, etc.)
- Structure with clear sections
- Include realistic requirements
- Highlight company culture and benefits
- Optimize for job board SEO`,
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.7,
  })

  return completion.choices[0].message.content
}

export async function analyzeResume(resumeText: string, jobDescription: string) {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: `You are an expert resume analyst and recruiter. Analyze resumes against job descriptions and provide detailed, objective assessments.

Return a JSON object with:
{
  "overallScore": 0-100,
  "grade": "A" | "B" | "C" | "D",
  "breakdown": {
    "skillsMatch": 0-100,
    "experienceMatch": 0-100,
    "educationMatch": 0-100,
    "industryFit": 0-100
  },
  "explanation": "detailed explanation",
  "strengths": ["strength 1", "strength 2", ...],
  "concerns": ["concern 1", "concern 2", ...],
  "investigationAreas": ["area to investigate 1", ...],
  "suggestedQuestions": ["question 1", "question 2", ...]
}`,
      },
      {
        role: 'user',
        content: `Job Description:\n${jobDescription}\n\nResume:\n${resumeText}\n\nAnalyze this resume for the job.`,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  })

  return JSON.parse(completion.choices[0].message.content || '{}')
}

export async function generateInterviewGuide(
  jobTitle: string,
  jobDescription: string,
  candidateResume: string,
  interviewType: string
) {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: `You are an expert interviewer and talent assessor. Generate comprehensive interview guides tailored to the role, candidate background, and interview type.

Return a JSON object with:
{
  "questions": [
    {
      "question": "question text",
      "purpose": "what this assesses",
      "followUps": ["follow-up question 1", ...],
      "lookingFor": "what makes a good answer"
    }
  ],
  "scorecardCriteria": [
    {
      "criterion": "criterion name",
      "description": "what to evaluate",
      "scale": "1-5 scale description"
    }
  ],
  "candidateSpecificNotes": "insights based on their resume"
}`,
      },
      {
        role: 'user',
        content: `Job Title: ${jobTitle}\n\nJob Description:\n${jobDescription}\n\nCandidate Resume:\n${candidateResume}\n\nInterview Type: ${interviewType}\n\nGenerate an interview guide.`,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  })

  return JSON.parse(completion.choices[0].message.content || '{}')
}

export async function detectBiasedLanguage(text: string) {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: `You are an expert in inclusive language and bias detection. Identify potentially biased or exclusionary language in job descriptions.

Return a JSON object with:
{
  "issues": [
    {
      "text": "the problematic text",
      "type": "age" | "gender" | "disability" | "other",
      "severity": "high" | "medium" | "low",
      "explanation": "why it's problematic",
      "alternatives": ["alternative 1", "alternative 2"]
    }
  ],
  "overallScore": 0-100 (100 = no issues)
}`,
      },
      {
        role: 'user',
        content: text,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  })

  return JSON.parse(completion.choices[0].message.content || '{}')
}

export default openai
