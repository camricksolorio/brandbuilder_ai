export const loadGoogleFont = (fontName: string) => {
  // Check if font is already loaded
  const existingLink = document.querySelector(`link[href*="${fontName.replace(/\s+/g, '+')}"]`)
  if (existingLink) return

  // Create link element for Google Fonts
  const link = document.createElement('link')
  link.href = `https://fonts.googleapis.com/css2?family=${fontName.replace(/\s+/g, '+')}:wght@400;500;600;700&display=swap`
  link.rel = 'stylesheet'
  
  // Add to document head
  document.head.appendChild(link)
}

export const loadMultipleFonts = (fonts: string[]) => {
  fonts.forEach(font => loadGoogleFont(font))
}