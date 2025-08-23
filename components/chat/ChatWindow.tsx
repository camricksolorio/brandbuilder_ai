'use client'

import { useEffect, useRef } from 'react'
import LoadingSpinner from '../common/LoadingSpinner'

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

interface ColorPalette {
  darkText: string
  lightText: string
  accent1: string
  accent2: string
}

interface ChatWindowProps {
  palette: ColorPalette
  messages: Message[]
  isLoading?: boolean
}

export default function ChatWindow({ palette, messages, isLoading }: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const getTextColor = (backgroundColor: string): string => {
    if (!backgroundColor.includes('#')) return palette.darkText
    
    const hex = backgroundColor.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    
    return brightness < 128 ? palette.lightText : palette.darkText
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    })
  }

  return (
    <div className="flex flex-col flex-1 min-h-0" id = "chat-window">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.isUser ? 'rounded-br-sm' : 'rounded-bl-sm'
              }`}
              style={{
                backgroundColor: message.isUser ? palette.accent1 : palette.accent2,
                color: message.isUser 
                  ? getTextColor(palette.accent1)
                  : getTextColor(palette.accent2)
              }}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
              <p 
                className="text-xs mt-1 opacity-60"
              >
                {formatTime(message.timestamp)}
              </p>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div
              className="max-w-[80%] rounded-lg rounded-bl-sm p-3 flex items-center gap-2"
              style={{
                backgroundColor: palette.accent2,
                color: getTextColor(palette.accent2)
              }}
            >
              <LoadingSpinner size="sm" color={getTextColor(palette.accent2)} />
              <span className="text-sm">AI is thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}