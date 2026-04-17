import { useState } from 'react'
import { Button } from './components/Button/Button'

type Theme = 'light' | 'dark' | 'daylight' | 'moonlight' | 'rainy'

const themes: { id: Theme; label: string; emoji: string }[] = [
  { id: 'light',     label: 'Light',     emoji: '☀️' },
  { id: 'dark',      label: 'Dark',      emoji: '🌑' },
  { id: 'daylight',  label: 'Daylight',  emoji: '🌤' },
  { id: 'moonlight', label: 'Moonlight', emoji: '🌙' },
  { id: 'rainy',     label: 'Rainy',     emoji: '🌧' },
]

// Map theme id → class(es) applied to <html>
const themeClasses: Record<Theme, string> = {
  light:     '',
  dark:      'dark',
  daylight:  'daylight',
  moonlight: 'moonlight',
  rainy:     'rainy',
}

function applyTheme(theme: Theme) {
  const html = document.documentElement
  html.className = themeClasses[theme]
}

const IconAdd = () => (
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const IconArrow = () => (
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function App() {
  const [active, setActive] = useState<Theme>('light')

  function switchTheme(theme: Theme) {
    setActive(theme)
    applyTheme(theme)
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-default)] transition-colors duration-300">

      {/* Theme switcher bar */}
      <div className="flex items-center gap-2 px-8 py-4 border-b border-[var(--color-border-subtle)]">
        <span className="text-xs font-semibold text-[var(--color-text-weaker)] mr-2 uppercase tracking-wide">Theme</span>
        {themes.map(t => (
          <button
            key={t.id}
            onClick={() => switchTheme(t.id)}
            className={[
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
              active === t.id
                ? 'bg-[var(--color-bg-action-primary-default)] text-[var(--color-text-action-primary)] border-transparent'
                : 'bg-transparent text-[var(--color-text-weak)] border-[var(--color-border-subtle)] hover:border-[var(--color-border-strong)]',
            ].join(' ')}
          >
            <span>{t.emoji}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-8 py-16 flex flex-col gap-12">

        {/* Heading */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-weaker)] mb-2">Employee DS</p>
          <h1 className="text-3xl font-semibold text-[var(--color-text-default)]">Button</h1>
          <p className="mt-2 text-sm text-[var(--color-text-weak)]">Three hierarchy levels × interactive states, all driven by semantic tokens.</p>
        </div>

        {/* Variants */}
        <section className="flex flex-col gap-6">
          {[
            { label: 'Primary',   variant: 'primary'   as const },
            { label: 'Secondary', variant: 'secondary' as const },
            { label: 'Tertiary',  variant: 'tertiary'  as const },
          ].map(({ label, variant }) => (
            <div key={variant} className="flex flex-col gap-3">
              <span className="text-xs font-semibold text-[var(--color-text-weaker)]">{label}</span>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant={variant} label="Call to Action" />
                <Button variant={variant} label="With Icon" iconLeft={<IconAdd />} />
                <Button variant={variant} label="With Icon" iconRight={<IconArrow />} />
                <Button variant={variant} label="Disabled" disabled />
              </div>
            </div>
          ))}
        </section>

        {/* Divider */}
        <div className="border-t border-[var(--color-border-subtle)]" />

        {/* Token reference */}
        <section className="flex flex-col gap-3">
          <span className="text-xs font-semibold text-[var(--color-text-weaker)] uppercase tracking-wide">Active theme tokens</span>
          <div className="grid grid-cols-2 gap-2">
            {[
              ['bg-base',          'var(--color-bg-base)'],
              ['bg-subtle',        'var(--color-bg-subtle)'],
              ['text-default',     'var(--color-text-default)'],
              ['text-weak',        'var(--color-text-weak)'],
              ['border-subtle',    'var(--color-border-subtle)'],
              ['action-primary',   'var(--color-bg-action-primary-default)'],
            ].map(([name, value]) => (
              <div key={name} className="flex items-center gap-2 text-xs text-[var(--color-text-weak)]">
                <span
                  className="inline-block w-4 h-4 rounded border border-[var(--color-border-subtle)] shrink-0"
                  style={{ background: value }}
                />
                <span className="font-mono">{name}</span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
