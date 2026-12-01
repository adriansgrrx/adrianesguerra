'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

import { Carousel, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'

const PLACEHOLDER_IMAGE = '/project-placeholder.svg'

const R = 240 // cylinder radius (px)
const THETA = 35 // angular step between neighbours (degrees)

const SPRING = { type: 'spring', stiffness: 280, damping: 26, mass: 0.85 }
const SIDE_BLUR_LEVELS = [0.5, 1, 2, 4, 8, 16]

function SideProgressiveBlur({ side }) {
  const dir = side === 'left' ? 'to left' : 'to right'
  const step = 100 / SIDE_BLUR_LEVELS.length

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 z-20 w-14 sm:w-24 ${
        side === 'left' ? 'left-0' : 'right-0'
      }`}
    >
      {SIDE_BLUR_LEVELS.map((blur, i) => {
        const start = i * step
        const mid = (i + 1) * step
        const end = Math.min(100, (i + 2) * step)
        const mask =
          i === SIDE_BLUR_LEVELS.length - 1
            ? `linear-gradient(${dir}, rgba(0,0,0,0) ${start}%, rgba(0,0,0,1) 100%)`
            : `linear-gradient(${dir}, rgba(0,0,0,0) ${start}%, rgba(0,0,0,1) ${mid}%, rgba(0,0,0,1) ${end}%, rgba(0,0,0,0) ${Math.min(100, end + step)}%)`

        return (
          <div
            key={i}
            className="absolute inset-0"
            style={{
              zIndex: i + 1,
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        )
      })}
    </div>
  )
}

function isValidUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return false
  const trimmed = rawUrl.trim()
  if (!trimmed || trimmed === '#' || trimmed.toLowerCase() === 'n/a' || trimmed.startsWith('javascript:')) {
    return false
  }
  return true
}

function getProjectUrl(project) {
  if (!project) return null
  const candidates = [
    project.demoUrl,
    project.liveUrl,
    project.demo,
    project.demoLink,
    project.githubUrl,
  ]
  for (const url of candidates) {
    if (isValidUrl(url)) return url.trim()
  }
  return null
}

function arcStyle(offset) {
  const rad = (offset * THETA * Math.PI) / 180
  const abs = Math.abs(offset)

  return {
    x: R * Math.sin(rad),
    rotateY: -offset * THETA,
    scale: Math.max(0.48, 1 - abs * 0.16),
    opacity: abs > 2 ? 0 : 1,
    zIndex: 10 - abs,
  }
}

const RadialCarousel = ({ projects = [] }) => {
  const total = projects.length
  const [active, setActive] = React.useState(0)

  // Reset active index when the filtered project list changes
  React.useEffect(() => {
    setActive(0)
  }, [total])

  const go = React.useCallback(
    (dir) => {
      if (total <= 1) return
      setActive((i) => (i + dir + total) % total)
    },
    [total]
  )

  // Keyboard navigation (ignore when typing in inputs/textareas)
  React.useEffect(() => {
    const handler = (e) => {
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return
      if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'ArrowRight') go(1)
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [go])

  if (total === 0) return null

  const safeActive = active < total ? active : 0

  return (
    <Carousel className="flex w-full flex-col items-center gap-6 py-4 select-none">
      <div
        className="relative h-[340px] w-full overflow-hidden"
        style={{ perspective: '1000px' }}
      >
        {projects.map((project, i) => {
          let offset = 0
          if (total === 2) {
            offset = i === safeActive ? 0 : i > safeActive ? 1 : -1
          } else if (total > 2) {
            const raw = (i - safeActive + total) % total
            offset = raw > total / 2 ? raw - total : raw
          }

          const { x, rotateY, scale, opacity, zIndex } = arcStyle(offset)
          const isActive = offset === 0
          const projectUrl = getProjectUrl(project)

          return (
            <motion.div
              key={project.id ?? i}
              className={`absolute top-2 left-1/2 ${!isActive || projectUrl ? 'cursor-pointer' : 'cursor-default'}`}
              style={{ width: 276, height: 320, marginLeft: -138, zIndex }}
              animate={{ x, rotateY, scale, opacity }}
              transition={SPRING}
              onClick={() => {
                if (isActive) {
                  if (projectUrl) {
                    window.open(projectUrl, '_blank', 'noopener,noreferrer')
                  }
                } else {
                  setActive(i)
                }
              }}
              aria-label={
                isActive
                  ? projectUrl
                    ? `View ${project.title}`
                    : project.title
                  : `Focus ${project.title}`
              }
            >
              <div
                data-carousel-card="true"
                className="relative flex size-full flex-col justify-between overflow-hidden rounded-2xl bg-[#18191b] p-5"
              >
                {/* Background image (falls back to placeholder until project images are added) */}
                <img
                  src={project.image || PLACEHOLDER_IMAGE}
                  alt={`${project.title}${project.subtitle ? ` – ${project.subtitle}` : ''}`}
                  width={276}
                  height={320}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith(PLACEHOLDER_IMAGE)) {
                      e.currentTarget.src = PLACEHOLDER_IMAGE
                    }
                  }}
                  className="pointer-events-none absolute inset-0 size-full object-cover"
                />

                {/* Solid readability scrim over the background image */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-colors duration-200 ${
                    isActive
                      ? 'carousel-scrim-active bg-gradient-to-t from-[#131314] via-[#131314]/85 to-[#131314]/30'
                      : 'carousel-scrim-inactive bg-[#131314]/75'
                  }`}
                />

                {/* Top Title */}
                <div className="relative z-10">
                  <h3 className="text-base font-medium leading-snug text-white line-clamp-2">
                    {project.title}
                  </h3>
                </div>

                {/* Bottom Description & Active-only View Link */}
                <div className="relative z-10 space-y-3 pt-2">
                  <p className="text-xs leading-relaxed text-neutral-300 line-clamp-4">
                    {project.description}
                  </p>

                  {projectUrl && (
                    <motion.div
                      className="flex items-center justify-between gap-2"
                      animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <a
                        href={projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#a8c7fa] hover:underline underline-offset-4"
                        aria-label={`View ${project.title}`}
                      >
                        <span>View</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}

        {/* Left & Right Progressive Edge Blurs */}
        <SideProgressiveBlur side="left" />
        <SideProgressiveBlur side="right" />
      </div>

      {total > 1 && (
        <div className="flex items-center gap-4">
          <CarouselPrevious
            className="static top-auto left-auto translate-y-0 border-white/15 bg-[#1e1f20] text-neutral-200 hover:bg-[#282a2c] hover:text-white cursor-pointer"
            onClick={() => go(-1)}
            disabled={false}
          />

          <span className="font-mono text-xs text-neutral-400 tabular-nums">
            {String(safeActive + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>

          <CarouselNext
            className="static top-auto right-auto translate-y-0 border-white/15 bg-[#1e1f20] text-neutral-200 hover:bg-[#282a2c] hover:text-white cursor-pointer"
            onClick={() => go(1)}
            disabled={false}
          />
        </div>
      )}
    </Carousel>
  )
}

export default RadialCarousel
