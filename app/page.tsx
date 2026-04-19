import Footer from "@/src/components/layouts/Footer"
import Navbar from "../src/components/layouts/Navbar"
import Home from "@/src/components/sections/Home"
import Project from "@/src/components/sections/Project"
import Contact from "@/src/components/sections/Contact"

export const metadata = {
  title: "RazorPG - Portfolio",
  description:
    "Welcome to my portfolio! I'm a passionate web developer with a knack for creating dynamic and responsive web applications. Explore my projects and skills below.",
}

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="w-full flex-1 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-start gap-16">
          <Home />
          <Project />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  )
}
