'use client'

import { useState, useEffect, useRef } from 'react'

interface ScrambleTextProps {
  text: string
  className?: string
  href?: string
}

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export default function ScrambleText({ text, className = '', href = '#' }: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text)
  const [isHovering, setIsHovering] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isHovering) {
      let iteration = 0

      if (intervalRef.current) clearInterval(intervalRef.current)

      intervalRef.current = setInterval(() => {
        setDisplayText((prevText) =>
          text
            .split('')
            .map((letter, index) => {
              if (index < iteration) {
                return text[index]
              }
              if (letter === ' ') return ' '
              return characters[Math.floor(Math.random() * characters.length)]
            })
            .join('')
        )

        iteration += 1 / 3

        if (iteration >= text.length) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          setDisplayText(text)
        }
      }, 30)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
      setDisplayText(text)
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isHovering, text])

  // Check if it's a button-style link (has background)
  const isButton = className.includes('bg-')

  return (
    <a
      href={href}
      className={`${className} transition-colors duration-300 ${
        isButton
          ? isHovering ? 'bg-white text-black' : 'bg-brand-red text-white'
          : isHovering ? 'text-white' : 'text-brand-red'
      }`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {displayText}
    </a>
  )
}
