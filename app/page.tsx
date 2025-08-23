'use client'

import { useState, useEffect } from 'react'
import SplitLayout from '../components/layout/SplitLayout'
import ChatPanel from '../components/chat/ChatPanel'
import MainContent from '../components/pages/MainContent'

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

const generatePrimaryFont = () => {
  const primaryFonts = [
    'Arial, sans-serif',
    'Georgia, serif',
    'Times New Roman, serif',
    'Helvetica, sans-serif',
    'Verdana, sans-serif',
    'Courier New, monospace',
    'Impact, sans-serif',
    'Comic Sans MS, cursive',
    'Trebuchet MS, sans-serif',
    'Palatino, serif'
  ]
  return primaryFonts[Math.floor(Math.random() * primaryFonts.length)]
}

const generateSecondaryFont = () => {
  const secondaryFonts = [
    'Arial, sans-serif',
    'Georgia, serif',
    'Times New Roman, serif',
    'Helvetica, sans-serif',
    'Verdana, sans-serif',
    'Courier New, monospace',
    'Impact, sans-serif',
    'Comic Sans MS, cursive',
    'Trebuchet MS, sans-serif',
    'Palatino, serif'
  ]
  return secondaryFonts[Math.floor(Math.random() * secondaryFonts.length)]
}

const generateRandomPalette = (): ColorPalette => ({
  darkText: generateNearBlackColor(),
  lightText: generateOffWhiteColor(),
  accent1: generateDarkAccentColor(),
  accent2: generateLightAccentColor()
})

const generateRandomFont = (): FontPalette => ({
  primary: generatePrimaryFont(),
  secondary: generateSecondaryFont()
})

const getInitialFonts = (): FontPalette => ({
  primary: 'Helvetica, sans-serif',
  secondary: 'Helvetica, sans-serif'
})

const getInitialPalette = (): ColorPalette => ({
  darkText: '#1A1A1A',
  lightText: '#F8F9FA',
  accent1: '#1E3A8A',
  accent2: '#DBEAFE'
})

export default function Home() {
  const [palette, setPalette] = useState<ColorPalette>(getInitialPalette())
  const [fonts, setFonts] = useState<FontPalette>(getInitialFonts())

  useEffect(() => {
    setPalette(generateRandomPalette())
    setFonts(generateRandomFont())
  }, [])

  const handleGenerateColors = () => {
    setPalette(generateRandomPalette())
  }

  const handleGenerateFonts = () => {
    setFonts(generateRandomFont())
  }

  const updateColor = (colorKey: keyof ColorPalette, color: string) => {
    setPalette(prev => ({ ...prev, [colorKey]: color }))
  }

  const handleColorsReceived = (accent1: string, accent2: string) => {
    setPalette(prev => ({ 
      ...prev, 
      accent1: accent1,
      accent2: accent2
    }))
  }

  const handleFontsReceived = (primary: string, secondary: string) => {
    setFonts({ primary, secondary })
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
    <SplitLayout
      leftPanel={
        <ChatPanel 
          palette={palette} 
          onColorsReceived={handleColorsReceived}
          onFontsReceived={handleFontsReceived}
        />
      }
      rightPanel={
        <MainContent 
          palette={palette}
          fonts={fonts}
          onGenerateColors={handleGenerateColors}
          onGenerateFonts={handleGenerateFonts}
          onColorClick={openColorPicker}
        />
      }
      leftWidth="35%"
    />
  )
}