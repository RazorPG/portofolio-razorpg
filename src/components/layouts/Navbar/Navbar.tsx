"use client"

import { useEffect, useState } from "react"

function Navbar() {
  const [isHidden, setIsHidden] = useState(false)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsHidden(true)
      } else {
        setIsHidden(false)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div
      className={`w-full bg-[#0A0A0A]/95 backdrop-blur-sm p-4 text-white border-b border-[#10B981] fixed top-0 z-50 transition-transform duration-300 ease-out ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="flex items-center justify-between mx-auto max-w-7xl">
        <a href="#" className="text-lg md:text-2xl font-bold text-[#10B981]">
          <p>RazorPG | Portofolio</p>
        </a>
        <ul className="flex space-x-8 t text-sm md:text-xl">
          <li>
            <a
              href="#home"
              className="hover:text-[#10B981] transition-colors duration-300"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#project"
              className="hover:text-[#10B981] transition-colors duration-300"
            >
              Project
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-[#10B981] transition-colors duration-300"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
