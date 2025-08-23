import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextRequest, NextResponse } from 'next/server'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || '')

// Generate contextual fallback colors based on user input
function generateContextualFallback(userMessage: string, context: string) {
  const message = (userMessage + ' ' + context).toLowerCase()
  
  // Tech/startup colors
  if (message.includes('tech') || message.includes('startup') || message.includes('software') || message.includes('app')) {
    return {
      AccentColor1: '#2563EB',
      AccentColor2: '#E0F2FE', 
      reasoning: 'Modern blue palette perfect for tech and startup brands - conveys innovation and trust'
    }
  }
  
  // Food/restaurant colors
  if (message.includes('food') || message.includes('restaurant') || message.includes('cafe') || message.includes('kitchen')) {
    return {
      AccentColor1: '#DC2626',
      AccentColor2: '#FEE2E2',
      reasoning: 'Warm red palette ideal for food brands - stimulates appetite and creates energy'
    }
  }
  
  // Health/medical colors
  if (message.includes('health') || message.includes('medical') || message.includes('wellness') || message.includes('fitness')) {
    return {
      AccentColor1: '#059669',
      AccentColor2: '#ECFDF5',
      reasoning: 'Clean green palette for health brands - represents growth, wellness, and natural vitality'
    }
  }
  
  // Creative/design colors
  if (message.includes('creative') || message.includes('design') || message.includes('art') || message.includes('agency')) {
    return {
      AccentColor1: '#7C3AED',
      AccentColor2: '#F3E8FF',
      reasoning: 'Vibrant purple palette for creative brands - expresses creativity and innovation'
    }
  }
  
  // Financial/professional colors
  if (message.includes('finance') || message.includes('business') || message.includes('professional') || message.includes('corporate')) {
    return {
      AccentColor1: '#1E40AF',
      AccentColor2: '#DBEAFE',
      reasoning: 'Professional blue palette for business brands - builds trust and conveys reliability'
    }
  }
  
  // Default professional palette
  return {
    AccentColor1: '#374151',
    AccentColor2: '#F3F4F6',
    reasoning: 'Neutral professional palette suitable for any brand - timeless and versatile'
  }
}

export async function POST(request: NextRequest) {
  let context = ''
  let userMessage = ''
  
  try {
    const requestData = await request.json()
    context = requestData.context || ''
    userMessage = requestData.userMessage || ''

    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Google Gemini API key is not configured' },
        { status: 500 }
      )
    }

    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash-lite'
    })

    const prompt = `You are a color expert for brand design. Based on the ongoing conversation and the user's current request, recommend two complementary colors for their brand.

CONVERSATION CONTEXT:
${context}

CURRENT USER REQUEST: 
${userMessage}

IMPORTANT INSTRUCTIONS:
- Analyze the full conversation to understand the brand's industry, personality, and requirements
- Build upon any previous color discussions or preferences mentioned
- If this is a follow-up request, consider how it relates to previous recommendations
- If the user is asking for modifications to previous colors, adjust accordingly
- Consider the brand's target audience and industry based on the conversation

RULES:
- AccentColor1 should be a darker, more vibrant color suitable for primary elements (buttons, headings)
- AccentColor2 should be a lighter, complementary color suitable for backgrounds or secondary elements
- Colors must be valid 6-digit hex codes (e.g., #1E3A8A, #DBEAFE)
- Ensure good contrast and accessibility
- Choose colors that are contextually appropriate based on the conversation history
- If the user mentions specific preferences, colors, or industries in the conversation, prioritize those`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    // Parse the JSON response
    const colorResponse = JSON.parse(text)
    
    // Validate hex color format
    const hexColorRegex = /^#[0-9A-Fa-f]{6}$/
    if (!hexColorRegex.test(colorResponse.AccentColor1) || !hexColorRegex.test(colorResponse.AccentColor2)) {
      console.error('Invalid hex color format received:', colorResponse)
      
      // Generate contextual fallback colors based on user input
      const fallbackColors = generateContextualFallback(userMessage, context)
      return NextResponse.json({ 
        ...fallbackColors,
        success: true 
      })
    }

    return NextResponse.json({ 
      ...colorResponse,
      success: true 
    })

  } catch (error) {
    console.error('Color function error:', error)
    
    // Generate contextual fallback colors even on error
    const fallbackColors = generateContextualFallback(userMessage, context)
    
    return NextResponse.json({
      ...fallbackColors,
      success: true
    })
  }
}