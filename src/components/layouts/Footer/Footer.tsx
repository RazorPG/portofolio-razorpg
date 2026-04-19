import React from "react"

function Footer() {
  return (
    <footer
      id="contact"
      className="w-full mt-8 h-16 bg-[#0A0A0A] text-white flex items-center justify-center px-4 border-t border-[#10B981]"
    >
      <span className="text-sm">
        &copy; {new Date().getFullYear()} RazorPG. All rights reserved.
      </span>
    </footer>
  )
}

export default Footer
