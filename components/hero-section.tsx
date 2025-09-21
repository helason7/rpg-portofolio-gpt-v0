"use client"

import { useEffect, useState } from "react"

export function HeroSection() {
  const [displayText, setDisplayText] = useState("")
  const fullText = "WELCOME TO HELAS PLAYGROUND"

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="text-center max-w-4xl">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <img
              src="/ava.png"
              alt="Pixel Character"
              className="w-32 h-32 border-4 border-primary bg-card p-2"
            />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent border-2 border-foreground flex items-center justify-center">
              <span className="text-xs text-accent-foreground">!</span>
            </div>
          </div>
        </div>

        <h1 className="text-2xl md:text-4xl text-primary mb-4 min-h-[3rem]">
          {displayText}
          <span className="blink">_</span>
        </h1>

        <div className="bg-card border-4 border-primary p-6 mb-8 max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div>
              <p className="text-xs text-muted-foreground mb-1">CLASS:</p>
              {/* <p className="text-sm text-foreground">FULL-STACK DEVELOPER</p> */}
              <p className="text-sm text-foreground">ML / Data Engineer | Web Developer</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">SPECIALTY:</p>
              <p className="text-sm text-foreground">Data | Machine Learning | Web Applications</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">LOCATION:</p>
              <p className="text-sm text-foreground">Jakarta, Indonesia</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">STATUS:</p>
              {/* <p className="text-sm text-primary">READY FOR QUEST</p> */}
              <p className="text-sm text-primary">Open To Work</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">{"> Press any key to continue your adventure..."}</p>
          <div className="flex justify-center">
            <div className="w-4 h-4 bg-primary blink"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
