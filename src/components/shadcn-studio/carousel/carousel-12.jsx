'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

import { Carousel } from '@/components/ui/carousel'
import { Pointer } from '@/components/ui/pointer'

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
    zIndex: 10 - Math.round(abs),
  }
}

const SWIPE_LOCK_PX = 8
const SWIPE_THRESHOLD_PX = 40
const FLICK_DISTANCE_PX = 18
const FLICK_MAX_MS = 250

const RadialCarousel = ({ projects = [] }) => {
  const total = projects.length
  const [active, setActive] = React.useState(0)
  const [dragOffset, setDragOffset] = React.useState(0)
  const [isDragging, setIsDragging] = React.useState(false)
  const [pointerLabel, setPointerLabel] = React.useState('Swipe')

  const dragStateRef = React.useRef({
    active: false,
    locked: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startTime: 0,
    lastDx: 0,
  })
  const didSwipeRef = React.useRef(false)

  // Reset active index when the filtered project list changes
  React.useEffect(() => {
    setActive(0)
    setDragOffset(0)
    setIsDragging(false)
  }, [total])

  const go = React.useCallback(
    (dir) => {
      if (total <= 1) return
      setActive((i) => (i + dir + total) % total)
    },
    [total]
  )

  const handlePointerDown = React.useCallback(
    (e) => {
      if (total <= 1) return
      if (e.pointerType === 'mouse' && e.button !== 0) return

      dragStateRef.current = {
        active: true,
        locked: false,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
        lastDx: 0,
      }
      didSwipeRef.current = false
    },
    [total]
  )

  const handlePointerMove = React.useCallback((e) => {
    const state = dragStateRef.current
    if (!state.active || state.pointerId !== e.pointerId) return

    const dx = e.clientX - state.startX
    const dy = e.clientY - state.startY

    if (!state.locked) {
      if (Math.abs(dx) < SWIPE_LOCK_PX && Math.abs(dy) < SWIPE_LOCK_PX) return

      // Yield to vertical page scrolling if the gesture is primarily vertical
      if (Math.abs(dy) > Math.abs(dx)) {
        state.active = false
        return
      }

      state.locked = true
      didSwipeRef.current = true
      setIsDragging(true)
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    state.lastDx = dx
    const clamped = Math.max(-0.45, Math.min(0.45, dx / 220))
    setDragOffset(clamped)
  }, [])

  const finishDrag = React.useCallback(
    (e, cancelled = false) => {
      const state = dragStateRef.current
      if (!state.active || state.pointerId !== e.pointerId) return

      const wasLocked = state.locked
      const dx = cancelled ? 0 : state.lastDx
      const elapsed = performance.now() - state.startTime

      state.active = false
      state.locked = false
      state.pointerId = null
      state.lastDx = 0

      if (wasLocked) {
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId)
          }
        } catch {
          // Ignore if pointer capture was already released
        }

        const isSwipe =
          Math.abs(dx) >= SWIPE_THRESHOLD_PX ||
          (Math.abs(dx) >= FLICK_DISTANCE_PX && elapsed <= FLICK_MAX_MS)

        if (isSwipe) {
          go(dx < 0 ? 1 : -1)
        }

        setDragOffset(0)
        setIsDragging(false)

        // Prevent the trailing click event from opening/selecting a card after a swipe
        window.setTimeout(() => {
          didSwipeRef.current = false
        }, 0)
      }
    },
    [go]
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
      <div className="relative w-full [@media(hover:hover)]:[&_*]:cursor-none">
        <Pointer>
          <div className="hidden [@media(hover:hover)]:inline-flex items-center gap-1 rounded-full bg-[#a8c7fa] px-3 py-1 text-xs font-mono font-medium text-[#0a315b] shadow-md whitespace-nowrap">
            <span>{isDragging ? 'Swipe' : pointerLabel}</span>
            {!isDragging && pointerLabel === 'View' && (
              <ArrowUpRight className="h-3.5 w-3.5" />
            )}
          </div>
        </Pointer>

        <div
          className={`relative h-[356px] w-full overflow-hidden touch-pan-y ${
            total > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
          }`}
          style={{ perspective: '1000px' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishDrag(e, false)}
          onPointerCancel={(e) => finishDrag(e, true)}
        >
          {projects.map((project, i) => {
            let offset = 0
            if (total === 2) {
              offset = i === safeActive ? 0 : i > safeActive ? 1 : -1
            } else if (total > 2) {
              const raw = (i - safeActive + total) % total
              offset = raw > total / 2 ? raw - total : raw
            }

            const { x, rotateY, scale, opacity, zIndex } = arcStyle(offset + dragOffset)
            const isActive = offset === 0
            const projectUrl = getProjectUrl(project)

            return (
              <motion.div
                key={project.id ?? i}
                className={`absolute top-3 left-1/2 ${
                  isDragging
                    ? 'cursor-grabbing'
                    : !isActive || projectUrl
                      ? 'cursor-pointer'
                      : 'cursor-default'
                }`}
                style={{ width: 276, height: 320, marginLeft: -138, zIndex }}
                animate={{ x, rotateY, scale, opacity }}
                transition={isDragging ? { duration: 0.08, ease: 'linear' } : SPRING}
                onMouseEnter={() => setPointerLabel(isActive && projectUrl ? 'View' : 'Swipe')}
                onMouseLeave={() => setPointerLabel('Swipe')}
                onClick={() => {
                if (didSwipeRef.current) return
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
                className="relative flex size-full flex-col justify-between overflow-hidden rounded-2xl bg-[#18191b] p-5 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.45),0_2px_6px_-2px_rgba(0,0,0,0.28)]"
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

                {/* Readability scrim over the background image */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-colors duration-200 ${
                    isActive
                      ? 'carousel-scrim-active bg-gradient-to-t from-[#131314]/95 via-[#131314]/60 to-[#131314]/25'
                      : 'carousel-scrim-inactive bg-[#131314]/60'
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
                  <p className="font-sans text-xs font-normal not-italic leading-relaxed text-white line-clamp-4">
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
      </div>

      {total > 1 && (
        <div className="flex items-center justify-center">
          <span className="font-mono text-xs text-neutral-400 tabular-nums">
            {String(safeActive + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      )}
    </Carousel>
  )
}

export default RadialCarousel
