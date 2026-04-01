import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: { variant: 'primary', size: 'md', label: 'Button' },
}

export const Secondary: Story = {
  args: { variant: 'secondary', size: 'md', label: 'Button' },
}

export const Tertiary: Story = {
  args: { variant: 'tertiary', size: 'md', label: 'Button' },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-[var(--spacing-md)]">
      <Button variant="primary" size="sm" label="Small" />
      <Button variant="primary" size="md" label="Medium" />
      <Button variant="primary" size="lg" label="Large" />
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-[var(--spacing-md)]">
      <Button variant="primary"   size="md" label="Primary" />
      <Button variant="secondary" size="md" label="Secondary" />
      <Button variant="tertiary"  size="md" label="Tertiary" />
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-[var(--spacing-md)]">
      <Button variant="primary"   size="md" label="Primary"   disabled />
      <Button variant="secondary" size="md" label="Secondary" disabled />
      <Button variant="tertiary"  size="md" label="Tertiary"  disabled />
    </div>
  ),
}
