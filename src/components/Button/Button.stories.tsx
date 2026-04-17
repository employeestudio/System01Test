import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

// Minimal inline SVGs matching the Figma icons (add-01, arrow-down)
const IconAdd = () => (
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const IconArrowDown = () => (
  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'base',
      values: [{ name: 'base', value: 'var(--color-bg-base, #fafaf9)' }],
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'tertiary'] },
    size:    { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    iconLeft:  { control: false },
    iconRight: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof Button>

// ── Single variants ─────────────────────────────────────────
export const Primary: Story = {
  args: { variant: 'primary', label: 'Call to Action' },
}

export const Secondary: Story = {
  args: { variant: 'secondary', label: 'Call to Action' },
}

export const Tertiary: Story = {
  args: { variant: 'tertiary', label: 'Call to Action' },
}

// ── Figma grid: 3 variants × 3 states ───────────────────────
export const AllVariants: Story = {
  name: 'All Variants',
  render: () => (
    <div
      className="grid gap-[var(--spacing-md)] p-[var(--spacing-xl)]"
      style={{ gridTemplateColumns: 'repeat(3, auto)', background: 'var(--color-bg-base)' }}
    >
      {/* Header row */}
      <span className="text-[10px] font-semibold text-[var(--color-text-weaker)] text-center">Primary</span>
      <span className="text-[10px] font-semibold text-[var(--color-text-weaker)] text-center">Secondary</span>
      <span className="text-[10px] font-semibold text-[var(--color-text-weaker)] text-center">Tertiary</span>
      {/* Default */}
      <Button variant="primary"   label="Call to Action" />
      <Button variant="secondary" label="Call to Action" />
      <Button variant="tertiary"  label="Call to Action" />
      {/* Hover — simulated via Storybook class */}
      <Button variant="primary"   label="Call to Action" className="!bg-[var(--color-bg-action-primary-hover)]" />
      <Button variant="secondary" label="Call to Action" className="!bg-[var(--color-bg-action-secondary-hover)]" />
      <Button variant="tertiary"  label="Call to Action" className="!bg-[var(--color-bg-action-tertiary-hover)]" />
      {/* Pressed */}
      <Button variant="primary"   label="Call to Action" className="!bg-[var(--color-bg-action-primary-pressed)]" />
      <Button variant="secondary" label="Call to Action" className="!bg-[var(--color-bg-action-secondary-pressed)]" />
      <Button variant="tertiary"  label="Call to Action" className="!bg-[var(--color-bg-action-tertiary-pressed)]" />
    </div>
  ),
}

// ── Sizes ────────────────────────────────────────────────────
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-[var(--spacing-md)]">
      <Button variant="primary" size="sm" label="Small" />
      <Button variant="primary" size="md" label="Medium" />
      <Button variant="primary" size="lg" label="Large" />
    </div>
  ),
}

// ── Icons ────────────────────────────────────────────────────
export const WithIconLeft: Story = {
  args: { variant: 'primary', label: 'Call to Action', iconLeft: <IconAdd /> },
}

export const WithIconRight: Story = {
  args: { variant: 'primary', label: 'Call to Action', iconRight: <IconArrowDown /> },
}

export const WithBothIcons: Story = {
  name: 'With Both Icons',
  render: () => (
    <div className="flex items-center gap-[var(--spacing-md)]">
      <Button variant="primary"   label="Call to Action" iconLeft={<IconAdd />} iconRight={<IconArrowDown />} />
      <Button variant="secondary" label="Call to Action" iconLeft={<IconAdd />} iconRight={<IconArrowDown />} />
      <Button variant="tertiary"  label="Call to Action" iconLeft={<IconAdd />} iconRight={<IconArrowDown />} />
    </div>
  ),
}

// ── Disabled ─────────────────────────────────────────────────
export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-[var(--spacing-md)]">
      <Button variant="primary"   label="Call to Action" disabled />
      <Button variant="secondary" label="Call to Action" disabled />
      <Button variant="tertiary"  label="Call to Action" disabled />
    </div>
  ),
}
