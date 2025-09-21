"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  const [showDialog, setShowDialog] = useState(false)
  const [currentDialog, setCurrentDialog] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const dialogs = [
    "Greetings, brave adventurer! Do you wish to send me a message?",
    "Excellent choice! Please share your quest details with me.",
    "Your message has been received! I shall respond to your call for adventure soon.",
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setCurrentDialog(2)
    // Here you would typically send the form data
    setTimeout(() => {
      setShowDialog(false)
      setCurrentDialog(0)
      setFormData({ name: "", email: "", message: "" })
    }, 3000)
  }

  return (
    <section id="contact" className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl text-primary mb-4">{"> COMMUNICATION_TERMINAL.EXE"}</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="bg-card border-4 border-primary p-8 relative">
          <div className="flex items-start gap-4 mb-6">
            <div className="flex-shrink-0">
              <img src="/8-bit-pixel-art-npc-character-messenger-retro-gami.jpg" alt="NPC Messenger" className="w-16 h-16 border-2 border-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm text-primary mb-2">CONTACT_NPC</h3>
              <div className="bg-secondary border-2 border-border p-4 relative">
                <p className="text-sm leading-relaxed">
                  {showDialog
                    ? dialogs[currentDialog]
                    : "Greetings, traveler! I am the Contact NPC. Would you like to send a message to the developer?"}
                </p>
                <div className="absolute -left-2 top-4 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-border"></div>
              </div>
            </div>
          </div>

          {!showDialog && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => {
                  setShowDialog(true)
                  setCurrentDialog(1)
                }}
                className="bg-primary text-primary-foreground border-2 border-primary hover:bg-primary/80 shake"
              >
                {"> YES, I want to contact"}
              </Button>
              <Button
                variant="outline"
                className="border-2 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground shake bg-transparent"
              >
                {"> NO, maybe later"}
              </Button>
            </div>
          )}

          {showDialog && currentDialog === 1 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted-foreground mb-2">{"> ENTER YOUR NAME:"}</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3 bg-secondary border-2 border-border text-foreground text-sm focus:border-primary focus:outline-none"
                    placeholder="Your character name..."
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-2">{"> ENTER YOUR EMAIL:"}</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 bg-secondary border-2 border-border text-foreground text-sm focus:border-primary focus:outline-none"
                    placeholder="your.email@realm.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-muted-foreground mb-2">{"> DESCRIBE YOUR QUEST:"}</label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 bg-secondary border-2 border-border text-foreground text-sm focus:border-primary focus:outline-none resize-none"
                  placeholder="Tell me about your project or collaboration idea..."
                />
              </div>

              <div className="flex gap-4 justify-center">
                <Button
                  type="submit"
                  className="bg-primary text-primary-foreground border-2 border-primary hover:bg-primary/80 glow"
                >
                  {"> SEND MESSAGE"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowDialog(false)}
                  className="border-2 border-muted text-muted-foreground hover:bg-muted hover:text-muted-foreground"
                >
                  {"> CANCEL"}
                </Button>
              </div>
            </form>
          )}

          {showDialog && currentDialog === 2 && (
            <div className="text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-primary border-2 border-foreground mx-auto flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
              </div>
              <p className="text-sm text-primary mb-4">
                Message sent successfully! Check your inventory for a response soon.
              </p>
              <div className="flex justify-center">
                <div className="w-4 h-4 bg-accent blink"></div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground mb-4">{"> Alternative communication channels:"}</p>
          <div className="flex justify-center gap-4">
            {[
              { name: "EMAIL", value: "alex@developer.quest" },
              { name: "LINKEDIN", value: "/in/alexdeveloper" },
              { name: "GITHUB", value: "/alexdeveloper" },
            ].map((contact) => (
              <div key={contact.name} className="text-center">
                <p className="text-xs text-muted-foreground">{contact.name}</p>
                <p className="text-xs text-primary">{contact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
