"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"

const TECH_STACK = [
  { name: "Express", icon: "/images/tect-stack/express.png" },
  { name: "MongoDB", icon: "/images/tect-stack/mongodb.png" },
  { name: "React", icon: "/images/tect-stack/react.png" },
  { name: "Tailwind CSS", icon: "/images/tect-stack/tailwindcss.png" },
  { name: "TypeScript", icon: "/images/tect-stack/typescript.png" },
  { name: "Next.js", icon: "/images/tect-stack/nextjs.png" },
  { name: "Vue", icon: "/images/tect-stack/vue.png" },
  { name: "Nuxt.js", icon: "/images/tect-stack/nuxtjs.png" },
  { name: "Node.js", icon: "/images/tect-stack/nodejs.png" },
  { name: "JavaScript", icon: "/images/tect-stack/javascript.png" },
  { name: "Bootstrap", icon: "/images/tect-stack/bootstrap.png" },
  { name: "CSS", icon: "/images/tect-stack/css.png" },
  { name: "HTML", icon: "/images/tect-stack/html.png" },
]

type MarqueeDirection = "left-to-right" | "right-to-left"

type TechStackMarqueeProps = {
  direction?: MarqueeDirection
}

export default function TechStackMarquee({
  direction = "left-to-right",
}: TechStackMarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<number | null>(null)
  const lastFrameRef = useRef<number>(0)
  const offsetRef = useRef<number>(0)
  const isPausedRef = useRef<boolean>(false)

  useEffect(() => {
    const track = trackRef.current

    if (!track) {
      return
    }

    const getGap = () => {
      const styles = window.getComputedStyle(track)
      const rawGap = styles.columnGap || styles.gap || "0"
      return Number.parseFloat(rawGap) || 0
    }

    const speed = 100
    const recycleTriggerRatio = 0.8

    const step = (timestamp: number) => {
      if (lastFrameRef.current === 0) {
        lastFrameRef.current = timestamp
      }

      const deltaSeconds = (timestamp - lastFrameRef.current) / 1000
      lastFrameRef.current = timestamp

      if (!isPausedRef.current) {
        const gap = getGap()

        if (direction === "left-to-right") {
          offsetRef.current += deltaSeconds * speed

          let lastItem = track.lastElementChild as HTMLElement | null

          while (lastItem) {
            const itemWidth = lastItem.getBoundingClientRect().width + gap
            const recycleThreshold = itemWidth * recycleTriggerRatio

            if (Math.abs(offsetRef.current) < recycleThreshold) {
              break
            }

            offsetRef.current -= itemWidth
            track.prepend(lastItem)
            lastItem = track.lastElementChild as HTMLElement | null
          }
        } else {
          offsetRef.current -= deltaSeconds * speed

          let firstItem = track.firstElementChild as HTMLElement | null

          while (firstItem) {
            const itemWidth = firstItem.getBoundingClientRect().width + gap
            const recycleThreshold = itemWidth * recycleTriggerRatio

            if (Math.abs(offsetRef.current) < recycleThreshold) {
              break
            }

            offsetRef.current += itemWidth
            track.append(firstItem)
            firstItem = track.firstElementChild as HTMLElement | null
          }
        }

        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
      }

      frameRef.current = window.requestAnimationFrame(step)
    }

    frameRef.current = window.requestAnimationFrame(step)

    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
      }

      track.style.transform = "translate3d(0, 0, 0)"
      offsetRef.current = 0
      lastFrameRef.current = 0
    }
  }, [direction])

  return (
    <div
      className="tech-stack-marquee relative mt-2 w-screen overflow-hidden py-6"
      onMouseEnter={() => {
        isPausedRef.current = true
      }}
      onMouseLeave={() => {
        isPausedRef.current = false
      }}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[10vw] bg-linear-to-r from-[#0A0A0A] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[10vw] bg-linear-to-l from-[#0A0A0A] to-transparent" />

      <div
        ref={trackRef}
        className="flex w-max items-center gap-6 will-change-transform"
      >
        {TECH_STACK.map((stack, index) => (
          <div
            key={`stack-${stack.name}-${index}`}
            className="flex min-w-30 md:min-w-42 items-center gap-3 rounded-xl border border-[#10B981]/35 bg-[#0f1b16] p-2 md:px-4 md:py-3 shadow-[0_0_14px_rgba(16,1 85,129,0.18)]"
          >
            <Image
              src={stack.icon}
              alt={stack.name}
              width={28}
              height={28}
              className="h-10 w-10  md:h-14 md:w-14 object-contain"
            />
            <span className="text-sm font-semibold text-[#d7ffe8]">
              {stack.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
