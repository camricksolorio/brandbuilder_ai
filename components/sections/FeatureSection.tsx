'use client'

import { useEffect } from 'react'
import FeatureCard from '../ui/FeatureCard'
import { loadGoogleFont } from '../../utils/fontLoader'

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

interface FeatureSectionProps {
  palette: ColorPalette
  fonts: FontPalette
}

export default function FeatureSection({ palette, fonts }: FeatureSectionProps) {
  useEffect(() => {
    loadGoogleFont(fonts.primary)
    loadGoogleFont(fonts.secondary)
  }, [fonts.primary, fonts.secondary])
  const getTextColor = (backgroundColor: string): string => {
    if (!backgroundColor.includes('#')) return palette.darkText
    
    const hex = backgroundColor.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    
    return brightness < 128 ? palette.lightText : palette.darkText
  }

  const features = [
    {
      title: "AI-Powered Generation",
      description: "Our advanced AI analyzes design trends and generates cohesive color palettes and typography combinations that work perfectly together.",
      icon: (
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke={getTextColor(palette.accent1)} 
          strokeWidth="2"
        >
          <path d="M9 12l2 2 4-4"/>
          <path d="M12 2L2 7v10c0 5.55 3.84 10 9 10 5.16 0 9-4.45 9-10V7l-8-5z"/>
        </svg>
      ),
      variant: "primary" as const
    },
    {
      title: "Instant Iteration",
      description: "Don't like what you see? Generate new combinations with a single click. Fine-tune individual colors to match your vision perfectly.",
      icon: (
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke={getTextColor(palette.accent2)} 
          strokeWidth="2"
        >
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
          <path d="M21 3v5h-5"/>
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
          <path d="M8 16H3v5"/>
        </svg>
      ),
      variant: "secondary" as const
    },
    {
      title: "Export Ready",
      description: "Export your complete style guide with hex codes, CSS variables, and design tokens ready for your development team.",
      icon: (
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke={getTextColor(palette.accent1)} 
          strokeWidth="2"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7,10 12,15 17,10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
      ),
      variant: "primary" as const
    }
  ]

  return (
    <section className="px-6 py-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
            palette={palette}
            fonts={fonts}
            variant={feature.variant}
          />
        ))}
      </div>
    </section>
  )
}