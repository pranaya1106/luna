'use client'

import { useState, useEffect } from 'react'
import Loader from '@/components/Loader'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Tagline from '@/components/Tagline'
import { AnimatePresence } from 'framer-motion'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Preload fonts before showing content
    document.fonts.ready.then(() => {
      setTimeout(() => {
        setIsLoading(true)
      }, 100)
    })
  }, [])

  const handleLoadingComplete = () => {
    // Smooth transition: loader fades out, then content appears
    setTimeout(() => {
      setIsLoading(false)
      setTimeout(() => {
        setShowContent(true)
      }, 400)
    }, 300)
  }

  return (
    <main className="relative min-h-screen bg-black">
      <AnimatePresence mode="wait">
        {isLoading && <Loader key="loader" onComplete={handleLoadingComplete} />}
      </AnimatePresence>
      
      {showContent && (
        <>
          <Header />
          <Hero />
          <Tagline />
        </>
      )}
    </main>
  )
}
