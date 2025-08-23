'use client'

import { useEffect } from 'react'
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

interface NavBarProps {
  palette: ColorPalette
  fonts: FontPalette
  onGenerateColors: () => void
  onGenerateFonts: () => void
  onColorClick: (colorKey: keyof ColorPalette, element: HTMLElement) => void
}

export default function NavBar({ palette, fonts, onGenerateColors, onGenerateFonts, onColorClick }: NavBarProps) {
  useEffect(() => {
    loadGoogleFont(fonts.primary)
    loadGoogleFont(fonts.secondary)
  }, [fonts.primary, fonts.secondary])
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
      <div className="flex items-center space-x-8">
        <h1 
          className="text-xl font-bold" 
          style={{ 
            color: palette.darkText,
            fontFamily: fonts.primary
          }}
        >
          BrandBuilder.AI
        </h1>
        <div className="hidden md:flex space-x-6">
          <a 
            href="#" 
            className="hover:opacity-70" 
            style={{ 
              color: palette.darkText,
              fontFamily: fonts.secondary
            }}
          >
            Features
          </a>
          <a 
            href="#" 
            className="hover:opacity-70" 
            style={{ 
              color: palette.darkText,
              fontFamily: fonts.secondary
            }}
          >
            Pricing
          </a>
          <a 
            href="#" 
            className="hover:opacity-70" 
            style={{ 
              color: palette.darkText,
              fontFamily: fonts.secondary
            }}
          >
            About
          </a>
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <div className="flex space-x-2">
          <div 
            className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
            style={{ backgroundColor: palette.darkText }}
            onClick={(e) => onColorClick('darkText', e.currentTarget)}
          />
          <div 
            className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
            style={{ backgroundColor: palette.lightText }}
            onClick={(e) => onColorClick('lightText', e.currentTarget)}
          />
          <div 
            className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
            style={{ backgroundColor: palette.accent1 }}
            onClick={(e) => onColorClick('accent1', e.currentTarget)}
          />
          <div 
            className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
            style={{ backgroundColor: palette.accent2 }}
            onClick={(e) => onColorClick('accent2', e.currentTarget)}
          />
        </div>
        <button
          onClick={onGenerateColors}
          className="px-4 py-2 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
          style={{ backgroundColor: palette.accent1 }}
        >
          Generate Colors
        </button>
        <button
          onClick={onGenerateFonts}
          className="px-4 py-2 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
          style={{ backgroundColor: palette.accent1 }}
        >
          Generate Fonts
        </button>
      </div>
    </nav>
  )
}