'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface Project {
  id: number
  title: string
  year: string
  category: string
  image: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'AI-Powered Analytics Dashboard',
    year: '2026',
    category: 'Full Stack',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
  },
  {
    id: 2,
    title: 'Machine Learning Platform',
    year: '2026',
    category: 'AI Engineering',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&q=80',
  },
  {
    id: 3,
    title: 'E-Commerce Experience',
    year: '2025',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
  },
  {
    id: 4,
    title: 'Neural Network Visualizer',
    year: '2025',
    category: 'AI Engineering',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80',
  },
]

export default function ProjectGrid() {
  return (
    <section className="pt-40 md:pt-48 lg:pt-56 px-4 md:px-8 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-[1800px] mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{
              duration: 0.8,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group cursor-pointer"
          >
            {/* Image Container */}
            <div className="relative aspect-video overflow-hidden bg-gray-900">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Project Info */}
            <div className="mt-4 space-y-1">
              <h3 className="font-sans text-base md:text-lg uppercase tracking-wide text-white font-bold group-hover:text-brand-red transition-colors duration-300">
                {project.title}
              </h3>
              <p className="font-sans text-xs tracking-wider uppercase text-gray-500">
                {project.category} · ©{project.year}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
