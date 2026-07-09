'use client'

import { useState, useEffect } from 'react'
import Loader from '@/components/Loader'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import TaglineSkillsTransition from '@/components/TaglineSkillsTransition'
import Projects from '@/components/Projects'
import RadialOrbitalTimeline from '@/components/RadialOrbitalTimeline'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Skills from '@/components/Skills'
import { Briefcase, Code, Cpu, GraduationCap, Globe, Star } from 'lucide-react'

import { AnimatePresence } from 'framer-motion'

const TIMELINE_DATA = [
  {
    id: 1,
    title: 'Planning',
    date: 'Phase 01',
    content: 'Break down the project into clear goals, define scope, map user flows, and set a realistic timeline before writing a single line of code.',
    category: 'Process',
    icon: Briefcase,
    relatedIds: [2, 3],
    status: 'completed' as const,
    energy: 85,
  },
  {
    id: 2,
    title: 'Design',
    date: 'Phase 02',
    content: 'Wireframe layouts in Figma, choose typography and color systems, and build high-fidelity prototypes that feel right before development.',
    category: 'Process',
    icon: Star,
    relatedIds: [1, 3],
    status: 'completed' as const,
    energy: 90,
  },
  {
    id: 3,
    title: 'Development',
    date: 'Phase 03',
    content: 'Build with Next.js, TypeScript, and Tailwind CSS. Component-first architecture, clean code, and performance-first decisions throughout.',
    category: 'Process',
    icon: Code,
    relatedIds: [2, 4],
    status: 'completed' as const,
    energy: 95,
  },
  {
    id: 4,
    title: 'Animation',
    date: 'Phase 04',
    content: 'Layer scroll-driven motion with Framer Motion and GSAP. Smooth transitions and micro-interactions that add life without distracting.',
    category: 'Process',
    icon: Cpu,
    relatedIds: [3, 5],
    status: 'completed' as const,
    energy: 88,
  },
  {
    id: 5,
    title: 'Testing',
    date: 'Phase 05',
    content: 'Cross-browser and responsive testing across devices. Catch edge cases, fix layout breaks, and validate performance metrics.',
    category: 'Process',
    icon: Globe,
    relatedIds: [4, 6],
    status: 'in-progress' as const,
    energy: 78,
  },
  {
    id: 6,
    title: 'Shipping',
    date: 'Phase 06',
    content: 'Deploy to Vercel with CI/CD, monitor performance, gather feedback, and iterate fast. Done is better than perfect — ship and improve.',
    category: 'Process',
    icon: GraduationCap,
    relatedIds: [5, 1],
    status: 'in-progress' as const,
    energy: 80,
  },
]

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
          <TaglineSkillsTransition skills={<Skills />} />
          <Projects />
          <RadialOrbitalTimeline timelineData={TIMELINE_DATA} />
          <Contact />
          <Footer />
        </>
      )}
    </main>
  )
}
