import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextRequest, NextResponse } from 'next/server'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || '')

export async function POST(request: NextRequest) {
  try {
    const { message, chatHistory } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    if (!process.env.GOOGLE_GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Google Gemini API key is not configured' },
        { status: 500 }
      )
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' })

    const systemPrompt = `You are an expert AI brand consultant and designer. Your job is to:

1. First, determine if the user needs color recommendations, font recommendations, or both
2. Call the appropriate functions if needed
3. Then provide a natural, conversational response that explains what you did

Available functions:
- generate_colors: Call when user asks about colors, palettes, or general branding
- generate_fonts: Call when user asks about fonts, typography, or general branding

Response format - You MUST respond with valid JSON:
{
  "functions_to_call": ["function_name1", "function_name2"],
  "context": "Brief context for the functions"
}

After calling functions, you'll receive the results and should provide a natural response that:
- Explains what you recommended and why
- Mentions the specific colors/fonts you chose
- Gives branding advice in a conversational tone
- If no functions were called, redirect to branding topics politely

Examples of when to call functions:
- "I need colors for my startup" → ["generate_colors"]
- "What fonts work well?" → ["generate_fonts"]  
- "Help design my brand" → ["generate_colors", "generate_fonts"]
- "What's the weather?" → [] (no functions)`

    let conversationHistory = `${systemPrompt}\n\n`
    
    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.forEach((msg: { isUser: boolean; content: string }) => {
        if (msg.isUser) {
          conversationHistory += `User: ${msg.content}\n`
        } else {
          conversationHistory += `Assistant: ${msg.content}\n`
        }
      })
    }

    conversationHistory += `User: ${message}\nAssistant:`

    const result = await model.generateContent(conversationHistory)
    const response = result.response
    const text = response.text()

    try {
      // Parse the function calling response from the AI
      const functionResponse = JSON.parse(text)
      
      let colorResults: { AccentColor1: string; AccentColor2: string; reasoning: string; success: boolean } | null = null
      let fontResults: { primaryFont: string; secondaryFont: string; reasoning: string; success: boolean } | null = null

      // Call the specified functions first
      if (functionResponse.functions_to_call && Array.isArray(functionResponse.functions_to_call)) {
        const functionPromises = []

        if (functionResponse.functions_to_call.includes('generate_colors')) {
          functionPromises.push(
            fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/functions/colors`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                context: `${functionResponse.context || ''}\n\nChat History:\n${conversationHistory}`,
                userMessage: message
              })
            }).then(res => res.json()).then(data => ({ type: 'colors', data }))
          )
        }

        if (functionResponse.functions_to_call.includes('generate_fonts')) {
          functionPromises.push(
            fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/functions/fonts`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                context: `${functionResponse.context || ''}\n\nChat History:\n${conversationHistory}`,
                userMessage: message
              })
            }).then(res => res.json()).then(data => ({ type: 'fonts', data }))
          )
        }

        // Wait for all function calls to complete
        const functionResults = await Promise.all(functionPromises)
        
        // Extract function results
        functionResults.forEach((result: { type: string; data: { success: boolean; [key: string]: string | boolean } }) => {
          if (result.type === 'colors' && result.data.success) {
            colorResults = result.data as { AccentColor1: string; AccentColor2: string; reasoning: string; success: boolean }
          }
          if (result.type === 'fonts' && result.data.success) {
            fontResults = result.data as { primaryFont: string; secondaryFont: string; reasoning: string; success: boolean }
          }
        })
      }

      // Now generate a natural response using the function results and chat history
      let finalResponsePrompt = `You are an expert AI brand consultant. Based on the conversation history and current message, provide a natural response.

Chat History:
${conversationHistory}

Current user message: "${message}"`

      if (colorResults && 'AccentColor1' in colorResults) {
        const colors = colorResults as { AccentColor1: string; AccentColor2: string; reasoning: string; success: boolean }
        finalResponsePrompt += `

You recommended these colors:
- Primary Color (AccentColor1): ${colors.AccentColor1}
- Secondary Color (AccentColor2): ${colors.AccentColor2}
- Reasoning: ${colors.reasoning}`
      }

      if (fontResults && 'primaryFont' in fontResults) {
        const fonts = fontResults as { primaryFont: string; secondaryFont: string; reasoning: string; success: boolean }
        finalResponsePrompt += `

You recommended these fonts:
- Primary Font: ${fonts.primaryFont}
- Secondary Font: ${fonts.secondaryFont}
- Reasoning: ${fonts.reasoning}`
      }

      finalResponsePrompt += `

Write a natural, friendly response that:
- Continues the conversation appropriately based on chat history
- If you made recommendations, explain what you recommended and why
- Mention specific colors and/or fonts by name if applicable
- Provide helpful branding advice relevant to the conversation
- Be conversational and professional
- Reference previous parts of the conversation when relevant
- If no functions were called, respond helpfully to their question or politely redirect to branding topics

Respond with only the natural text message, no JSON formatting.`

      // Generate the final natural response
      const finalResult = await model.generateContent(finalResponsePrompt)
      const finalResponse = finalResult.response
      const naturalMessage = finalResponse.text()

      // Prepare the response object
      const response: {
        message: string
        success: boolean
        AccentColor1?: string
        AccentColor2?: string
        primaryFont?: string
        secondaryFont?: string
      } = {
        message: naturalMessage,
        success: true
      }

      // Add function results for frontend application
      if (colorResults && 'AccentColor1' in colorResults) {
        const colors = colorResults as { AccentColor1: string; AccentColor2: string; reasoning: string; success: boolean }
        response.AccentColor1 = colors.AccentColor1
        response.AccentColor2 = colors.AccentColor2
      }
      if (fontResults && 'primaryFont' in fontResults) {
        const fonts = fontResults as { primaryFont: string; secondaryFont: string; reasoning: string; success: boolean }
        response.primaryFont = fonts.primaryFont
        response.secondaryFont = fonts.secondaryFont
      }

      return NextResponse.json(response)
    } catch (parseError) {
      // Fallback if AI doesn't return valid JSON - provide context-aware response
      console.error('JSON Parse Error:', parseError)
      
      // Generate a fallback response with context
      const fallbackPrompt = `You are an expert AI brand consultant. The user sent this message: "${message}"

Chat History:
${conversationHistory}

Provide a helpful, natural response based on their message and conversation history. Be conversational and professional.

Respond with only the natural text message, no JSON formatting.`

      try {
        const fallbackResult = await model.generateContent(fallbackPrompt)
        const fallbackResponse = fallbackResult.response
        const fallbackMessage = fallbackResponse.text()
        
        return NextResponse.json({ 
          message: fallbackMessage,
          success: true 
        })
      } catch (fallbackError) {
        console.error('Fallback Error:', fallbackError)
        return NextResponse.json({ 
          message: "I'd be happy to help you with your branding! What specific aspect would you like to work on - colors, fonts, or overall brand identity?",
          success: true 
        })
      }
    }

  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to generate response. Please try again.',
        success: false 
      },
      { status: 500 }
    )
  }
}