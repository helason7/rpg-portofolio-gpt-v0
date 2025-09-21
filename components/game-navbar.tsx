"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function GameNavbar() {
  const [activeItem, setActiveItem] = useState("")

  const menuItems = [
    { id: "about", label: "ABOUT", href: "#about" },
    { id: "skills", label: "SKILLS", href: "#skills" },
    { id: "projects", label: "PROJECTS", href: "#projects" },
    { id: "contact", label: "CONTACT", href: "#contact" },
  ]

  const scrollToSection = (href: string, id: string) => {
    setActiveItem(id)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 border-b-4 border-primary">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary border-2 border-foreground relative">
              <div className="absolute inset-1 bg-accent"></div>
            </div>
            <span className="text-sm text-primary">PORTFOLIO.EXE</span>
          </div>

          <div className="flex gap-1">
            {menuItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                className={`
                  text-xs px-3 py-2 border-2 transition-all duration-200
                  ${
                    activeItem === item.id
                      ? "bg-primary text-primary-foreground border-primary glow"
                      : "border-transparent hover:border-primary hover:bg-primary/20 shake"
                  }
                `}
                onClick={() => scrollToSection(item.href, item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-muted-foreground">LVL</span>
            <span className="text-muted-foreground">7</span>
            <div className="w-2 h-2 bg-primary blink"></div>
          </div>
        </div>
      </div>
    </nav>
  )
}
