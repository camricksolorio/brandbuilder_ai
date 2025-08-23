'use client'

import { useState } from 'react'

interface ColorPalette {
  darkText: string
  lightText: string
  accent1: string
  accent2: string
}

interface ChatInputProps {
  palette: ColorPalette
  onSendMessage?: (message: string) => void
  isLoading?: boolean
}

export default function ChatInput({ palette, onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState('')

  const getTextColor = (backgroundColor: string): string => {
    if (!backgroundColor.includes('#')) return palette.darkText
    
    const hex = backgroundColor.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    
    return brightness < 128 ? palette.lightText : palette.darkText
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && onSendMessage) {
      onSendMessage(message.trim())
      setMessage('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="p-4 border-t" style={{ borderColor: palette.accent2 }}>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me about branding, colors, or design..."
          className="flex-1 resize-none rounded-lg px-3 py-2 text-sm border focus:outline-none focus:ring-2 transition-all"
          style={{
            borderColor: palette.accent2,
            backgroundColor: palette.lightText,
            color: palette.darkText
          }}
          rows={1}
        />
        <button
          type="submit"
          disabled={!message.trim() || isLoading}
          className="px-4 py-2 rounded-lg font-medium text-sm transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            backgroundColor: palette.accent1,
            color: getTextColor(palette.accent1)
          }}
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  )
}