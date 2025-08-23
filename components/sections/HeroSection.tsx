'use client'

import { useEffect } from 'react'
import Button from '../ui/Button'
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

interface HeroSectionProps {
  palette: ColorPalette
  fonts: FontPalette
}

export default function HeroSection({ palette, fonts }: HeroSectionProps) {
  useEffect(() => {
    loadGoogleFont(fonts.primary)
    loadGoogleFont(fonts.secondary)
  }, [fonts.primary, fonts.secondary])
  return (
    <section className="px-6 py-16 text-center">
      <h1 
        className="text-5xl font-bold mb-6" 
        style={{ 
          color: palette.darkText,
          fontFamily: fonts.primary
        }}
      >
        Create Your Perfect Brand
      </h1>
      <p 
        className="text-xl mb-8 max-w-2xl mx-auto opacity-70" 
        style={{ 
          color: palette.darkText,
          fontFamily: fonts.secondary
        }}
      >
        Generate cohesive style guides instantly with our{' '}
        <span style={{ color: palette.accent1 }}>AI-powered</span> brand builder. 
        The fastest way to create professional branding that converts.
      </p>
      <div className="flex gap-4 justify-center">
        <Button variant="primary" palette={palette}>
          Get Started
        </Button>
        <Button variant="secondary" palette={palette}>
          Learn More
        </Button>
      </div>
    </section>
  )
}