'use client'

import NavBar from '../navigation/NavBar'
import HeroSection from '../sections/HeroSection'
import FeatureSection from '../sections/FeatureSection'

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

interface MainContentProps {
  palette: ColorPalette
  fonts: FontPalette
  onGenerateColors: () => void
  onGenerateFonts: () => void
  onColorClick: (colorKey: keyof ColorPalette, element: HTMLElement) => void
}

export default function MainContent({ 
  palette, 
  fonts,
  onGenerateColors,
  onGenerateFonts, 
  onColorClick 
}: MainContentProps) {
  return (
    <div className="min-h-screen" style={{ color: palette.darkText }}>
      <NavBar 
        palette={palette} 
        fonts={fonts}
        onGenerateColors={onGenerateColors}
        onGenerateFonts={onGenerateFonts}
        onColorClick={onColorClick}
      />
      <HeroSection palette={palette} fonts={fonts} />
      <FeatureSection palette={palette} fonts={fonts} />
    </div>
  )
}