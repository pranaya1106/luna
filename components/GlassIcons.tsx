'use client'

import './GlassIcons.css'

const gradientMapping: Record<string, string> = {
  blue:   'linear-gradient(hsl(223, 90%, 50%), hsl(208, 90%, 50%))',
  purple: 'linear-gradient(hsl(283, 90%, 50%), hsl(268, 90%, 50%))',
  red:    'linear-gradient(hsl(3, 90%, 50%), hsl(348, 90%, 50%))',
  indigo: 'linear-gradient(hsl(253, 90%, 50%), hsl(238, 90%, 50%))',
  orange: 'linear-gradient(hsl(43, 90%, 50%), hsl(28, 90%, 50%))',
  green:  'linear-gradient(hsl(123, 90%, 40%), hsl(108, 90%, 40%))',
}

interface GlassIconItem {
  icon: React.ReactElement
  color: string
  label: string
  customClass?: string
}

interface GlassIconsProps {
  items: GlassIconItem[]
  className?: string
  activeIndex?: number | null
  onItemClick?: (index: number) => void
}

export default function GlassIcons({ items, className, activeIndex, onItemClick }: GlassIconsProps) {
  const getBg = (color: string) =>
    gradientMapping[color] ? { background: gradientMapping[color] } : { background: color }

  return (
    <div className={`icon-btns ${className || ''}`}>
      {items.map((item, i) => (
        <button
          key={i}
          type="button"
          aria-label={item.label}
          onClick={() => onItemClick?.(i)}
          className={`icon-btn ${item.customClass || ''} ${activeIndex === i ? 'icon-btn--active' : ''}`}
        >
          <span className="icon-btn__back" style={getBg(item.color)} />
          <span className="icon-btn__front">
            <span className="icon-btn__icon" aria-hidden="true">{item.icon}</span>
          </span>
          <span className="icon-btn__label">{item.label}</span>
        </button>
      ))}
    </div>
  )
}
