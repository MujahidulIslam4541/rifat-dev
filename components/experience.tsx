"use client"

import React from "react"
import { motion } from "framer-motion"
import { Briefcase } from "lucide-react"

type Experience = {
  id: number
  role: string
  company: string
  period: string
  description: string
}

const experiences: Experience[] = [
  {
    id: 1,
    role: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    period: "2022 - Present",
    description:
      "Leading full stack development for enterprise applications, mentoring junior developers, and architecting scalable solutions.",
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Digital Solutions LLC",
    period: "2020 - 2022",
    description:
      "Developed and maintained multiple web applications, implemented new features, and optimized performance.",
  },
  {
    id: 3,
    role: "Junior Developer",
    company: "StartUp Studio",
    period: "2019 - 2020",
    description:
      "Built web applications from scratch, learned modern development practices, and contributed to open source projects.",
  },
]

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="mb-2 text-3xl font-bold">Experience</h2>
        <p className="mb-10 text-gray-400">My professional journey</p>
      </motion.div>

      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="flex gap-6"
          >
            {/* Timeline Icon & Line */}
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              {idx !== experiences.length - 1 && (
                <div className="my-2 h-16 w-1 bg-gradient-to-b from-blue-500 to-transparent" />
              )}
            </div>

            {/* Content Card */}
            <motion.div whileHover={{ scale: 1.02 }}>
              <div className="flex-1 rounded-xl border border-gray-700/50 bg-gradient-to-br from-gray-900/50 to-gray-800/30 p-6 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10">
                <div className="mb-2 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-blue-400">{exp.company}</p>
                  </div>
                  <div className="text-right text-sm whitespace-nowrap text-gray-400">
                    📅 {exp.period}
                  </div>
                </div>
                <p className="text-gray-300">{exp.description}</p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
