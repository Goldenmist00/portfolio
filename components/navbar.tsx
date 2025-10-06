"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-[9999] bg-black/95 backdrop-blur-md border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="font-orbitron text-xl font-bold text-foreground">
              Atharva <span className="text-primary">Sarwade</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                href="/#about"
                className="font-geist text-foreground hover:text-primary transition-colors duration-200"
              >
                About
              </a>
              <a
                href="/#projects"
                className="font-geist text-foreground hover:text-primary transition-colors duration-200"
              >
                Projects
              </a>
              <a
                href="/#skills"
                className="font-geist text-foreground hover:text-primary transition-colors duration-200"
              >
                Skills
              </a>
              <a
                href="/#contact"
                className="font-geist text-foreground hover:text-primary transition-colors duration-200"
              >
                Contact
              </a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="mailto:atharvasarwade0@gmail.com"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-geist border-0 rounded-md px-4 py-2"
            >
              Get in touch
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary transition-colors duration-200"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/98 border-t border-primary/20">
              <a
                href="/#about"
                className="block px-3 py-2 font-geist text-foreground hover:text-primary transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                About
              </a>
              <a
                href="/#projects"
                className="block px-3 py-2 font-geist text-foreground hover:text-primary transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                Projects
              </a>
              <a
                href="/#skills"
                className="block px-3 py-2 font-geist text-foreground hover:text-primary transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                Skills
              </a>
              <a
                href="/#contact"
                className="block px-3 py-2 font-geist text-foreground hover:text-primary transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </a>
              <div className="px-3 py-2">
                <a
                  href="mailto:atharvasarwade0@gmail.com"
                  className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-geist border-0 rounded-md px-4 py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
