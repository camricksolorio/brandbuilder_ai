'use client'

import { useState, useEffect } from 'react'

interface ColorPalette {
  darkText: string
  lightText: string
  accent1: string
  accent2: string
}

const generateDarkAccentColor = () => {
  const darkColors = [
    '#1E3A8A', '#7C2D12', '#166534', '#7C3AED', '#BE185D', '#DC2626',
    '#EA580C', '#0F766E', '#1D4ED8', '#7C3AED', '#BE123C', '#059669',
    '#0369A1', '#9333EA', '#C2410C', '#15803D', '#B91C1C', '#0891B2'
  ]
  return darkColors[Math.floor(Math.random() * darkColors.length)]
}

const generateLightAccentColor = () => {
  const lightColors = [
    '#DBEAFE', '#FEF3C7', '#ECFDF5', '#F3E8FF', '#FCE7F3', '#FEE2E2',
    '#FED7AA', '#F0FDFA', '#EFF6FF', '#FAF5FF', '#FDF2F8', '#F0FDF4',
    '#E0F2FE', '#F5F3FF', '#FFF7ED', '#F0FDF4', '#FEE2E2', '#E0F7FA'
  ]
  return lightColors[Math.floor(Math.random() * lightColors.length)]
}

const generateNearBlackColor = () => {
  const nearBlackColors = [
    '#0A0A0A', '#111111', '#1A1A1A', '#222222', '#0D1117', '#161B22',
    '#131516', '#1C1C1C', '#0F0F0F', '#242424', '#1E1E1E', '#2D2D2D'
  ]
  return nearBlackColors[Math.floor(Math.random() * nearBlackColors.length)]
}

const generateOffWhiteColor = () => {
  const offWhiteColors = [
    '#FFFFFF', '#FEFEFE', '#FDFDFD', '#FBFBFB', '#F9F9F9', '#F8F8F8',
    '#F7F7F7', '#F6F6F6', '#F5F5F5', '#F4F4F4', '#F3F3F3', '#F2F2F2'
  ]
  return offWhiteColors[Math.floor(Math.random() * offWhiteColors.length)]
}

const generateRandomPalette = (): ColorPalette => ({
  darkText: generateNearBlackColor(),
  lightText: generateOffWhiteColor(),
  accent1: generateDarkAccentColor(),
  accent2: generateLightAccentColor()
})

const isColorDark = (color: string): boolean => {
  const hex = color.replace('#', '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness < 128
}

const getTextColor = (backgroundColor: string, palette: ColorPalette): string => {
  return isColorDark(backgroundColor) ? palette.lightText : palette.darkText
}

const getInitialPalette = (): ColorPalette => ({
  darkText: '#1A1A1A',
  lightText: '#F8F9FA',
  accent1: '#1E3A8A',
  accent2: '#DBEAFE'
})

export default function Home() {
  const [palette, setPalette] = useState<ColorPalette>(getInitialPalette())

  useEffect(() => {
    setPalette(generateRandomPalette())
  }, [])

  const handleGenerateColors = () => {
    setPalette(generateRandomPalette())
  }

  const updateColor = (colorKey: keyof ColorPalette, color: string) => {
    setPalette(prev => ({ ...prev, [colorKey]: color }))
  }

  const openColorPicker = (colorKey: keyof ColorPalette, element: HTMLElement) => {
    const input = document.createElement('input')
    input.type = 'color'
    input.value = palette[colorKey]
    input.style.position = 'absolute'
    input.style.opacity = '0'
    input.style.pointerEvents = 'none'
    
    const rect = element.getBoundingClientRect()
    input.style.left = `${rect.left + window.scrollX}px`
    input.style.top = `${rect.bottom + window.scrollY + 5}px`
    
    document.body.appendChild(input)
    
    input.addEventListener('change', (e) => {
      updateColor(colorKey, (e.target as HTMLInputElement).value)
    })
    
    input.addEventListener('blur', () => {
      document.body.removeChild(input)
    })
    
    input.click()
    input.focus()
  }

  return (
    <div className="min-h-screen" style={{ color: palette.darkText }}>
      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-8">
          <h1 className="text-xl font-bold">BrandBuilder.AI</h1>
          <div className="hidden md:flex space-x-6">
            <a href="#" className="hover:opacity-70">Features</a>
            <a href="#" className="hover:opacity-70">Pricing</a>
            <a href="#" className="hover:opacity-70">About</a>
          </div>
        </div>
        
        {/* Color Selector */}
        <div className="flex items-center space-x-3">
          <div className="flex space-x-2">
            <div 
              className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
              style={{ backgroundColor: palette.darkText }}
              onClick={(e) => openColorPicker('darkText', e.currentTarget)}
            />
            <div 
              className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
              style={{ backgroundColor: palette.lightText }}
              onClick={(e) => openColorPicker('lightText', e.currentTarget)}
            />
            <div 
              className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
              style={{ backgroundColor: palette.accent1 }}
              onClick={(e) => openColorPicker('accent1', e.currentTarget)}
            />
            <div 
              className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer"
              style={{ backgroundColor: palette.accent2 }}
              onClick={(e) => openColorPicker('accent2', e.currentTarget)}
            />
          </div>
          <button
            onClick={handleGenerateColors}
            className="px-4 py-2 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
            style={{ backgroundColor: palette.accent1 }}
          >
            Generate
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-16 text-center">
        <h1 className="text-5xl font-bold mb-6" style={{ color: palette.darkText }}>
          Create Your Perfect Brand
        </h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto opacity-70" style={{ color: palette.darkText }}>
          Generate cohesive style guides instantly with our <span style={{ color: palette.accent1 }}>AI-powered</span> brand builder. 
          The fastest way to create professional branding that converts.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            className="px-8 py-4 font-semibold rounded-lg hover:opacity-90 transition-opacity"
            style={{ 
              backgroundColor: palette.accent1,
              color: getTextColor(palette.accent1, palette)
            }}
          >
            Get Started
          </button>
          <button
            className="px-8 py-4 font-semibold rounded-lg hover:opacity-90 transition-opacity"
            style={{ 
              backgroundColor: palette.accent2,
              color: getTextColor(palette.accent2, palette)
            }}
          >
            Learn More
          </button>
        </div>
      </section>

      {/* Cards Section */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div 
            className="p-6 rounded-lg shadow-lg border relative"
            style={{ backgroundColor: palette.accent1 }}
          >
            <h3 
              className="text-xl font-semibold mb-4" 
              style={{ color: getTextColor(palette.accent1, palette) }}
            >
              AI-Powered Generation
            </h3>
            <p 
              className="opacity-70 mb-8" 
              style={{ color: getTextColor(palette.accent1, palette) }}
            >
              Our advanced AI analyzes design trends and generates cohesive color palettes 
              and typography combinations that work perfectly together.
            </p>
            <div className="absolute bottom-4 right-4">
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke={getTextColor(palette.accent1, palette)} 
                strokeWidth="2"
              >
                <path d="M9 12l2 2 4-4"/>
                <path d="M12 2L2 7v10c0 5.55 3.84 10 9 10 5.16 0 9-4.45 9-10V7l-8-5z"/>
              </svg>
            </div>
          </div>

          <div 
            className="p-6 rounded-lg shadow-lg border relative"
            style={{ backgroundColor: palette.accent2 }}
          >
            <h3 
              className="text-xl font-semibold mb-4" 
              style={{ color: getTextColor(palette.accent2, palette) }}
            >
              Instant Iteration
            </h3>
            <p 
              className="opacity-70 mb-8" 
              style={{ color: getTextColor(palette.accent2, palette) }}
            >
              Don't like what you see? Generate new combinations with a single click. 
              Fine-tune individual colors to match your vision perfectly.
            </p>
            <div className="absolute bottom-4 right-4">
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke={getTextColor(palette.accent2, palette)} 
                strokeWidth="2"
              >
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
                <path d="M21 3v5h-5"/>
                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
                <path d="M8 16H3v5"/>
              </svg>
            </div>
          </div>

          <div 
            className="p-6 rounded-lg shadow-lg border relative"
            style={{ backgroundColor: palette.accent1 }}
          >
            <h3 
              className="text-xl font-semibold mb-4" 
              style={{ color: getTextColor(palette.accent1, palette) }}
            >
              Export Ready
            </h3>
            <p 
              className="opacity-70 mb-8" 
              style={{ color: getTextColor(palette.accent1, palette) }}
            >
              Export your complete style guide with hex codes, CSS variables, 
              and design tokens ready for your development team.
            </p>
            <div className="absolute bottom-4 right-4">
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke={getTextColor(palette.accent1, palette)} 
                strokeWidth="2"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7,10 12,15 17,10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}