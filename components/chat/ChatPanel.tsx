'use client'

import { useState } from 'react'
import ChatWindow from './ChatWindow'
import ChatInput from './ChatInput'

interface ColorPalette {
  darkText: string
  lightText: string
  accent1: string
  accent2: string
}

interface ChatPanelProps {
  palette: ColorPalette
  onColorsReceived?: (accent1: string, accent2: string) => void
  onFontsReceived?: (primary: string, secondary: string) => void
}

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

export default function ChatPanel({ palette, onColorsReceived, onFontsReceived }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m your AI brand assistant. I can help you create the perfect brand identity. What kind of brand are you looking to build?',
      isUser: false,
      timestamp: new Date()
    }
  ])
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (message: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      isUser: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: 'AI response!',
          isUser: false,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, aiMessage])

    // try {
    //   const response = await fetch('/api/chat', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({
    //       message: message,
    //       chatHistory: messages
    //     }),
    //   })

    //   const data = await response.json()

    //   if (data.success) {
    //     const aiMessage: Message = {
    //       id: (Date.now() + 1).toString(),
    //       content: data.message,
    //       isUser: false,
    //       timestamp: new Date()
    //     }
    //     setMessages(prev => [...prev, aiMessage])

    //     // Apply the received colors to the palette if present
    //     if (data.AccentColor1 && data.AccentColor2 && onColorsReceived) {
    //       onColorsReceived(data.AccentColor1, data.AccentColor2)
    //     }

    //     // Apply the received fonts to the palette if present
    //     if (data.primaryFont && data.secondaryFont && onFontsReceived) {
    //       onFontsReceived(data.primaryFont, data.secondaryFont)
    //     }
    //   } else {
    //     const errorMessage: Message = {
    //       id: (Date.now() + 1).toString(),
    //       content: 'Sorry, I encountered an error. Please try again.',
    //       isUser: false,
    //       timestamp: new Date()
    //     }
    //     setMessages(prev => [...prev, errorMessage])
    //   }
    // } catch (error) {
    //   console.error('Error sending message:', error)
    //   const errorMessage: Message = {
    //     id: (Date.now() + 1).toString(),
    //     content: 'Sorry, I encountered an error. Please try again.',
    //     isUser: false,
    //     timestamp: new Date()
    //   }
    //   setMessages(prev => [...prev, errorMessage])
    // } finally {
    //   setIsLoading(false)
    // }
  }

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: palette.lightText }}>
      {/* Chat Header */}
      <div 
        className="px-4 py-3 border-b flex items-center justify-between"
        style={{ 
          borderColor: palette.accent2,
          backgroundColor: palette.accent2 
        }}
      >
        <div className="flex items-center space-x-3">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: '#10B981' }}
          />
          <h2 
            className="font-semibold text-sm"
            style={{ color: palette.darkText }}
          >
            AI Brand Assistant
          </h2>
        </div>
        <div className="text-xs opacity-60" style={{ color: palette.darkText }}>
          Online
        </div>
      </div>

      {/* Chat Content */}
      <div className="flex-1 flex flex-col min-h-0">
        <ChatWindow palette={palette} messages={messages} isLoading={isLoading} />
        <ChatInput palette={palette} onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  )
}