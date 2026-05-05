"use client"

import React, { useState, useEffect } from "react"
import { Code, GitBranchPlus, Menu, X } from "lucide-react"
import RippleButton from "./ripple-button"

const navItems = [
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "coding", label: "Coding Activity" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (id: string) => {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
      setActiveSection(id)
      setMobileOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gray-900/95 shadow-2xl backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Left: Dev Logo Icon */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg transition-all hover:shadow-xl">
              <Code className="h-5 w-5 text-white" />
            </div>
            <span className="hidden text-sm font-semibold text-white sm:inline">
              Mujahidul
            </span>
          </div>

          {/* Right: Navigation Links + Buttons */}
          <div className="flex items-center gap-6">
            {/* Desktop Navigation */}
            <div className="hidden items-center gap-6 lg:flex">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative text-sm font-medium tracking-wide uppercase transition-all duration-300 ${
                    activeSection === item.id
                      ? "text-blue-400"
                      : "text-gray-300 hover:text-blue-400"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute right-0 bottom-[-4px] left-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600" />
                  )}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="hidden items-center gap-2 md:flex">
              <RippleButton
                variant="outline"
                onClick={() =>
                  window.open("https://github.com/MujahidulIslam4541", "_blank")
                }
                className="flex items-center gap-2 text-xs md:text-sm"
              >
                <GitBranchPlus className="h-4 w-4" />
                GitHub
              </RippleButton>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 transition-all hover:bg-gray-800 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="border-t border-gray-800 pt-2 pb-4 lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="w-full rounded-lg px-4 py-2 text-left text-gray-300 transition-all hover:bg-gray-800 hover:text-blue-400"
                >
                  {item.label}
                </button>
              ))}
              <div className="my-2 border-t border-gray-800" />
              <button
                onClick={() => handleNavClick("contact")}
                className="w-full rounded-lg bg-blue-500 px-4 py-2 font-medium text-white transition-all hover:bg-blue-600"
              >
                Contact Me
              </button>
              <button
                onClick={() =>
                  window.open("https://github.com/MujahidulIslam4541", "_blank")
                }
                className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-blue-500 px-4 py-2 font-medium text-blue-400 transition-all hover:bg-blue-500 hover:text-white"
              >
                <GitBranchPlus className="h-4 w-4" />
                GitHub
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Ripple Animation CSS */}
      <style jsx>{`
        @keyframes ripple {
          0% {
            width: 0;
            height: 0;
            opacity: 1;
          }
          100% {
            width: 400px;
            height: 400px;
            opacity: 0;
          }
        }
      `}</style>
    </nav>
  )
}
