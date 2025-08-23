import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextRequest, NextResponse } from 'next/server'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || '')

export async function POST(request: NextRequest) {
  try {
    const { context, userMessage } = await request.json()

    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Google Gemini API key is not configured' },
        { status: 500 }
      )
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' })

    // List of Google Fonts that are reliably available
    const availableFonts = [
      'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins', 'Source Sans Pro',
      'Oswald', 'Raleway', 'PT Sans', 'Lora', 'Merriweather', 'Playfair Display',
      'Noto Sans', 'Nunito', 'Ubuntu', 'Crimson Text', 'Work Sans', 'Fira Sans',
      'Rubik', 'DM Sans', 'Lexend', 'Plus Jakarta Sans', 'Outfit', 'Manrope'
    ]

    const prompt = `You are a typography expert for brand design. Based on the user's request and context, recommend two fonts for their brand from this list: ${availableFonts.join(', ')}.

Context: ${context}
User Request: ${userMessage}

You MUST respond with valid JSON in this exact format:
{
  "primaryFont": "Font Name",
  "secondaryFont": "Font Name", 
  "reasoning": "Brief explanation of why these fonts work well for their brand"
}

Rules:
- primaryFont: Used for navbar, titles, headings, and card titles - should be bold/impactful
- secondaryFont: Used for paragraphs and body text - should be highly readable
- Both fonts MUST be from the provided list exactly as written
- Consider brand personality, readability, and how fonts pair together
- Ensure good contrast between primary and secondary fonts`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    try {
      const fontResponse = JSON.parse(text)
      
      // Validate fonts are in our available list
      if (!availableFonts.includes(fontResponse.primaryFont) || !availableFonts.includes(fontResponse.secondaryFont)) {
        throw new Error('Invalid font selection')
      }

      return NextResponse.json({ 
        ...fontResponse,
        success: true 
      })
    } catch {
      // Fallback fonts
      return NextResponse.json({ 
        primaryFont: 'Inter',
        secondaryFont: 'Open Sans',
        reasoning: 'Clean, modern font pairing suitable for professional branding',
        success: true 
      })
    }

  } catch (error) {
    console.error('Font function error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to generate fonts',
        success: false 
      },
      { status: 500 }
    )
  }
}