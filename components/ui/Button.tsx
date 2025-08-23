'use client'

interface ColorPalette {
  darkText: string
  lightText: string
  accent1: string
  accent2: string
}

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  disabled?: boolean
  className?: string
  palette: ColorPalette
}

export default function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false, 
  className = '',
  palette 
}: ButtonProps) {
  const getTextColor = (backgroundColor: string): string => {
    if (!backgroundColor.includes('#')) return palette.darkText
    
    const hex = backgroundColor.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    
    return brightness < 128 ? palette.lightText : palette.darkText
  }

  const getButtonStyles = () => {
    const backgroundColor = variant === 'primary' ? palette.accent1 : palette.accent2
    return {
      backgroundColor,
      color: getTextColor(backgroundColor)
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-8 py-4 font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={getButtonStyles()}
    >
      {children}
    </button>
  )
}