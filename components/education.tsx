"use client"

import React from "react"
import { motion } from "framer-motion"
import { BookOpen, Wrench } from "lucide-react"

type EducationItem = {
  id: number
  title: string
  institution: string
  period: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

const educationData: EducationItem[] = [
  {
    id: 2,
    title: "SSC",
    institution: "Secondary School Certificate",
    period: "2016 - 2018",
    description:
      "Built a strong academic foundation and developed consistency, discipline, and problem-solving habits that later supported my technical journey.",
    icon: BookOpen,
  },
  {
    id: 3,
    title: "Diploma in Computer Science & Technology",
    institution: "Institute Name",
    period: "2020 - 2023",
    description:
      "Focused on computer science fundamentals, web development, database systems, and modern programming practices with hands-on project work.",
    icon: Wrench,
  },
]

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-2 text-3xl font-bold text-white">Education</h2>
            <p className="text-gray-400">
              Academic path with practical experience
            </p>
          </motion.div>
        </div>

        <div className="relative">
          <div className="absolute top-0 left-1/2 hidden h-full w-px -translate-x-1/2 lg:block">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              viewport={{ once: true }}
            >
              <div className="h-full origin-top bg-linear-to-b from-blue-500 via-purple-500 to-transparent" />
            </motion.div>
          </div>

          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div className="lg:pt-24">
              <motion.div
                initial={{ opacity: 0, x: -24, y: 16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                viewport={{ once: true }}
              >
                <EducationCard education={educationData[0]} align="left" />
              </motion.div>
            </div>

            <div className="lg:pt-0">
              <motion.div
                initial={{ opacity: 0, x: 24, y: -16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                viewport={{ once: true }}
              >
                <EducationCard education={educationData[1]} align="right" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function EducationCard({
  education,
  align,
}: {
  education: EducationItem
  align: "left" | "center" | "right"
}) {
  const IconComponent = education.icon

  return (
    <div className="group relative">
      <motion.div whileHover={{ scale: 1.02 }}>
        <div
          className={`absolute top-8 hidden -translate-y-1/2 lg:block ${
            align === "left"
              ? "-right-8"
              : align === "right"
                ? "-left-8"
                : "left-1/2 -translate-x-1/2"
          }`}
        >
          <div className="h-6 w-6 rounded-full border-4 border-gray-950 bg-linear-to-br from-blue-500 to-purple-600 shadow-lg">
            <motion.div
              initial={{ scale: 0.4, opacity: 0.6 }}
              whileInView={{ scale: 1, opacity: 1 }}
              animate={{ scale: [1, 1.12, 1] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              viewport={{ once: true }}
            >
              <div className="h-full w-full rounded-full border border-white/20" />
            </motion.div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-700/50 bg-linear-to-br from-gray-900/55 to-gray-800/35 p-6 shadow-lg shadow-black/10 backdrop-blur-sm transition-all hover:border-blue-500/40 hover:shadow-blue-500/10">
          <div className="mb-4 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-purple-600">
              <IconComponent className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                {education.title}
              </h3>
              <p className="text-sm text-blue-400">{education.institution}</p>
            </div>
          </div>

          <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
            <span>📅</span>
            <span>{education.period}</span>
          </div>

          <p className="leading-relaxed text-gray-300">
            {education.description}
          </p>
        </div>
      </motion.div>
    </div>
  )
}
