import React, { useEffect } from 'react'
import type { Preview, Decorator } from '@storybook/react-vite'
import { useDarkMode } from 'storybook-dark-mode'
import '../src/index.css'

// Explicitly toggle .dark on <html> inside the story preview iframe
const withDarkMode: Decorator = (Story) => {
  const isDark = useDarkMode()
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])
  return <Story />
}

const preview: Preview = {
  decorators: [withDarkMode],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
    darkMode: {
      classTarget: 'html',
      darkClass: 'dark',
      lightClass: '',
    },
    backgrounds: { disable: true },
  },
}

export default preview
