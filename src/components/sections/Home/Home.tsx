"use client"

import TechStackMarquee from "../../ui/TectStackMarquee"
import Image from "next/image"
import { useEffect, useState } from "react"

function Home() {
  const LIST_AS = ["Rafid Hilmi", "Student", "Full Stack Developer"]

  const [currentListAsIndex, setCurrentListAsIndex] = useState<number>(0)
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    let nextTriggerTimeout: ReturnType<typeof setTimeout>
    let swapTimeout: ReturnType<typeof setTimeout>

    const scheduleNextSwap = () => {
      nextTriggerTimeout = setTimeout(() => {
        setIsLeaving(true)

        swapTimeout = setTimeout(() => {
          setCurrentListAsIndex(prev => (prev + 1) % LIST_AS.length)
          setIsLeaving(false)
          scheduleNextSwap()
        }, 220)
      }, 2600)
    }

    scheduleNextSwap()

    return () => {
      clearTimeout(nextTriggerTimeout)
      clearTimeout(swapTimeout)
    }
  }, [])
  return (
    <section
      id="home"
      className="flex flex-col items-center justify-center w-full"
    >
      <div className="w-full flex items-center justify-around py-16 px-3">
        <div className="flex flex-col items-start justify-start gap-6 flex-1">
          <h2 className="text-3xl md:text-4xl font-bold text-[#10B981]">
            Hi, I'm{" "}
            <span
              key={LIST_AS[currentListAsIndex]}
              className="relative inline-flex items-center overflow-hidden rounded-md px-3 py-1"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-0 z-0 block rounded-md bg-[#10B981]/35 ring-1 ring-[#10B981]/40 motion-safe:will-change-transform ${
                  isLeaving ? "content-box-leave" : "content-box-enter"
                }`}
              />
              <span
                className={`relative z-10 inline-block motion-safe:will-change-transform motion-safe:transition-none ${
                  isLeaving ? "content-leave" : "content-enter"
                }`}
              >
                {LIST_AS[currentListAsIndex]}
              </span>
            </span>
          </h2>
          <p className="text-lg md:text-xl text-[#d7ffe8] max-w-md">
            I'm a passionate student and aspiring full stack developer with a
            strong foundation in web development. I enjoy creating dynamic and
            responsive web applications, and I'm always eager to learn new
            technologies and improve my skills. Welcome to my portfolio!
          </p>
        </div>
        <div className="items-center justify-end flex-1 hidden lg:flex">
          <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-[#10B981] bg-[radial-gradient(circle_at_center,#86EFAC_0%,#22C55E_45%,#166534_100%)] shadow-[0_0_20px_#10B981]">
            <Image
              src="/images/profile.png"
              alt="Profile Picture"
              width={150}
              height={150}
              className="object-cover w-full h-full object-top"
            />
          </div>
        </div>
      </div>

      <h2 className="text-3xl md:text-4xl font-semibold text-[#d7ffe8] after:content-[''] after:block after:w-full after:h-1 after:bg-[#10B981] after:rounded-full after:mt-2">
        Tech Stack
      </h2>
      <TechStackMarquee direction="left-to-right" />
      <TechStackMarquee direction="right-to-left" />
    </section>
  )
}

export default Home
