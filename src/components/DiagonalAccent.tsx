import { memo } from 'react'

interface DiagonalAccentProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
  size?: number
  className?: string
}

const DiagonalAccent = memo(function DiagonalAccent({
  position = 'top-right',
  size = 400,
  className = '',
}: DiagonalAccentProps) {
  const positionClasses = {
    'top-right': '-top-[100px] -right-[150px] max-md:-top-[50px] max-md:-right-[75px]',
    'top-left': '-top-[100px] -left-[150px] max-md:-top-[50px] max-md:-left-[75px]',
    'bottom-right': '-bottom-[100px] -right-[150px] max-md:-bottom-[50px] max-md:-right-[75px]',
    'bottom-left': '-bottom-[100px] -left-[150px] max-md:-bottom-[50px] max-md:-left-[75px]',
  }

  return (
    <div
      className={`absolute ${positionClasses[position]} pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        maxWidth: '50vw',
        maxHeight: '50vw',
      }}
    >
      <div
        className="w-full h-full bg-[#0eafff] diagonal-accent-rotate"
        style={{
          opacity: 0.6,
          boxShadow: '0 0 100px rgba(14, 175, 255, 0.15)',
          transform: 'rotate(45deg)',
        }}
      />
    </div>
  )
})

export default DiagonalAccent
