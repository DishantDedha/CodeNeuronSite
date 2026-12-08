'use client'

import { ThemeProvider } from 'next-themes'
import { useEffect } from 'react'

function EasterEgg() {
  useEffect(() => {
    console.log(
      '%c\n  ╔══════════════════════════════════╗\n  ║  Built by Code Neuron            ║\n  ║  We write code worth reading.    ║\n  ║                                  ║\n  ║  codeneuron.in/contact           ║\n  ╚══════════════════════════════════╝\n',
      'color: #B405CE; font-family: monospace;'
    )
  }, [])

  return null
}

export default function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
    >
      <EasterEgg />
      {children}
    </ThemeProvider>
  )
}
