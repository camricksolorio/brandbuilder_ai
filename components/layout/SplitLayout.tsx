'use client'

import { ReactNode } from 'react'

interface SplitLayoutProps {
  leftPanel: ReactNode
  rightPanel: ReactNode
  leftWidth?: string
}

export default function SplitLayout({ 
  leftPanel, 
  rightPanel, 
  leftWidth = "35%" 
}: SplitLayoutProps) {
  return (
    <div className="flex h-screen">
      <div 
        className="flex-shrink-0 border-r border-gray-200"
        style={{ width: leftWidth }}
        id ="chat-panel"
      >
        {leftPanel}
      </div>
      <div className="flex-1 overflow-auto">
        {rightPanel}
      </div>
    </div>
  )
}