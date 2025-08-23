'use client'

interface ColorPalette {
  darkText: string
  lightText: string
  accent1: string
  accent2: string
}

interface FontPalette {
  primary: string
  secondary: string
}

interface FeatureCardProps {
  title: string
  description: string
  icon: React.ReactNode
  palette: ColorPalette
  fonts: FontPalette
  variant?: 'primary' | 'secondary'
}

export default function FeatureCard({ 
  title, 
  description, 
  icon, 
  palette,
  fonts, 
  variant = 'primary' 
}: FeatureCardProps) {
  const getTextColor = (backgroundColor: string): string => {
    if (!backgroundColor.includes('#')) return palette.darkText
    
    const hex = backgroundColor.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    
    return brightness < 128 ? palette.lightText : palette.darkText
  }

  const backgroundColor = variant === 'primary' ? palette.accent1 : palette.accent2
  const textColor = getTextColor(backgroundColor)

  return (
    <div 
      className="p-6 rounded-lg shadow-lg border relative"
      style={{ backgroundColor }}
    >
      <h3 
        className="text-xl font-semibold mb-4" 
        style={{ 
          color: textColor,
          fontFamily: fonts.primary
        }}
      >
        {title}
      </h3>
      <p 
        className="opacity-70 mb-8" 
        style={{ 
          color: textColor,
          fontFamily: fonts.secondary
        }}
      >
        {description}
      </p>
      <div className="absolute bottom-4 right-4">
        {icon}
      </div>
    </div>
  )
}