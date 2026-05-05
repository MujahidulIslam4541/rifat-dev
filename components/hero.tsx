"use client"

import React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import HeroImage from "@/asserts/hero.webp"

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen pt-12 pb-24">
      <div
        className="absolute inset-0 bg-cover bg-center blur-in opacity-20"
        style={{ backgroundImage: `url(${HeroImage.src})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40" />

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid items-center gap-6 md:grid-cols-2"
        >
          <div className="space-y-4 py-12">
            <h1 className="text-4xl font-bold md:text-6xl">
              Mujahidul Islam Rifat
            </h1>

            <AnimatedRoles />

            <p className="max-w-xl text-muted-foreground">
              Front-end developer focused on clean UI, responsive design, and
              real-world projects that solve problems.
            </p>

            <div className="flex gap-3">
              <a href="#projects">
                <Button>View Projects</Button>
              </a>
              <a href="#contact">
                <Button variant="outline">Contact Me</Button>
              </a>
            </div>
          </div>

          <div>
            <div className="rounded-xl bg-card/60 p-6 shadow-md">
              <h3 className="font-medium">Quick Profile</h3>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                <li>Role: Front-End Developer | MERN Stack Developer</li>
                <li>Focus: Clean UI & responsive design</li>
                <li>
                  Experience: Movie Portal, Job Portal, EduNest, GlamGizmo...
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function AnimatedRoles() {
  const roles = ["Front-End Developer", "MERN Stack Developer", "Web Developer"]

  const [idx, setIdx] = React.useState(0)

  React.useEffect(() => {
    const t = setInterval(() => setIdx((s) => (s + 1) % roles.length), 2500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="h-8 overflow-hidden">
      <motion.div
        key={roles[idx]}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.4 }}
        className="text-lg font-medium"
      >
        {roles[idx]}
      </motion.div>
    </div>
  )
}
