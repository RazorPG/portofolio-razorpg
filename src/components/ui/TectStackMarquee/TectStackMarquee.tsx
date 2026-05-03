"use client"

import Image from "next/image"
import { useMemo, useState } from "react"

const TECH_STACK = [
  { name: "Express", icon: "/images/tect-stack/express.png" },
  { name: "MongoDB", icon: "/images/tect-stack/mongodb.png" },
  { name: "React", icon: "/images/tect-stack/react.png" },
  { name: "PostgreSQL", icon: "/images/tect-stack/postgresql.png" },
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
  const [isPaused, setIsPaused] = useState(false)

  const animationClass = useMemo(
    () =>
      direction === "right-to-left"
        ? "animate-tech-stack-left"
        : "animate-tech-stack-right",
    [direction]
  )

  const animationState = isPaused ? "paused" : "running"

  const renderTrack = (hiddenFromScreenReader: boolean) => (
    <ul
      aria-hidden={hiddenFromScreenReader || undefined}
      className={`flex shrink-0 items-center gap-6 pr-6 will-change-transform ${animationClass}`}
      style={{ animationPlayState: animationState }}
    >
      {TECH_STACK.map((stack, index) => (
        <li
          key={`${hiddenFromScreenReader ? "clone" : "main"}-${stack.name}-${index}`}
        >
          <div className="flex min-w-30 md:min-w-42 items-center gap-3 rounded-xl border border-[#10B981]/35 bg-[#0f1b16] p-2 md:px-4 md:py-3 shadow-[0_0_14px_rgba(16,1 85,129,0.18)]">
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
        </li>
      ))}
    </ul>
  )

  return (
    <div
      className="tech-stack-marquee relative mt-2 w-screen overflow-hidden py-6"
      onMouseEnter={() => {
        setIsPaused(true)
      }}
      onMouseLeave={() => {
        setIsPaused(false)
      }}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[10vw] bg-linear-to-r from-[#0A0A0A] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[10vw] bg-linear-to-l from-[#0A0A0A] to-transparent" />

      <div className="inline-flex w-full flex-nowrap overflow-hidden mask-[linear-gradient(to_right,transparent,black_8rem,black_calc(100%-8rem),transparent)]">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  )
}
