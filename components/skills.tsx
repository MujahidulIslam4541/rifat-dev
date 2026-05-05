"use client"

import React from "react"
import { motion } from "framer-motion"
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGitSquare,
  FaGithub,
  FaReact,
} from "react-icons/fa"
import { IoLogoJavascript, IoLogoFigma } from "react-icons/io5"
import { TbBrandTailwind, TbBrandVite } from "react-icons/tb"
import {
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiFirebase,
  SiJsonwebtokens,
  SiStripe,
  SiPostman,
  SiVercel,
  SiCanva,
} from "react-icons/si"
import { VscVscode } from "react-icons/vsc"

const frontendSkills = [
  { icon: FaHtml5, name: "HTML", color: "#E34F26" },
  { icon: FaCss3Alt, name: "CSS", color: "#1572B6" },
  { icon: IoLogoJavascript, name: "Javascript", color: "#F7DF1E" },
  { icon: FaReact, name: "React", color: "#61DAFB" },
  { icon: TbBrandTailwind, name: "Tailwind", color: "#06B6D4" },
  { icon: FaBootstrap, name: "Bootstrap", color: "#7952B3" },
  { icon: TbBrandVite, name: "Vite", color: "#646CFF" },
]

const backendSkills = [
  { icon: SiNodedotjs, name: "Node.js", color: "#339933" },
  { icon: SiExpress, name: "Express", color: "#68A063" },
  { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  { icon: SiMongoose, name: "Mongoose", color: "#880000" },
  { icon: SiFirebase, name: "Firebase", color: "#FFCA28" },
  { icon: SiJsonwebtokens, name: "JWT", color: "#D63AFF" },
  { icon: SiStripe, name: "Stripe", color: "#635BFF" },
]

const toolsSkills = [
  { icon: SiPostman, name: "Postman", color: "#FF6C37" },
  { icon: SiVercel, name: "Vercel", color: "#FFFFFF" },
  { icon: FaGitSquare, name: "Git", color: "#F05032" },
  { icon: FaGithub, name: "GitHub", color: "#FFFFFF" },
  { icon: VscVscode, name: "VSCode", color: "#007ACC" },
  { icon: SiCanva, name: "Canva", color: "#00C4CC" },
  { icon: IoLogoFigma, name: "Figma", color: "#F24E1E" },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="mb-2 text-3xl font-bold text-white">Skills</h2>
          <p className="text-gray-400">Technologies & Tools I Work With</p>
        </motion.div>

        {/* 3-Column Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Frontend Skills */}
          <SkillCategory title="Frontend" skills={frontendSkills} delay={0} />

          {/* Backend Skills */}
          <SkillCategory title="Backend" skills={backendSkills} delay={0.1} />

          {/* Tools Skills */}
          <SkillCategory title="Tools" skills={toolsSkills} delay={0.2} />
        </div>
      </div>

      <style jsx>{`
        @keyframes float-individual {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
      `}</style>
    </section>
  )
}

function SkillCategory({
  title,
  skills,
  delay,
}: {
  title: string
  skills: Array<{ icon: React.ComponentType<any>; name: string; color: string }>
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-900/50 to-gray-800/30 p-8 backdrop-blur-sm"
    >
      {/* Title */}
      <h3 className="mb-6 text-2xl font-bold text-white">{title}</h3>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {skills.map((skill, idx) => {
          const IconComponent = skill.icon
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: delay + idx * 0.05 }}
              viewport={{ once: true }}
              className="group relative"
              style={{
                animation: `float-individual 3s ease-in-out infinite`,
                animationDelay: `${idx * 0.15}s`,
              }}
            >
              {/* Glow Effect */}
              <div
                className="absolute -inset-0.5 rounded-xl opacity-0 blur transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(135deg, ${skill.color}40, ${skill.color}20)`,
                }}
              />

              {/* Card */}
              <div className="relative flex h-24 flex-col items-center justify-center gap-2 rounded-xl border border-gray-700 bg-gray-800/50 p-3 transition-all duration-500 hover:-translate-y-1 hover:scale-110 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20">
                {/* Icon */}
                <div
                  className="text-3xl transition-all duration-500 group-hover:scale-125 group-hover:rotate-12"
                  style={{ color: skill.color }}
                >
                  <IconComponent />
                </div>

                {/* Name */}
                <p className="text-xs font-semibold text-gray-300 transition-colors group-hover:text-white">
                  {skill.name}
                </p>

                {/* Shine Effect */}
                <div className="absolute inset-0 overflow-hidden rounded-xl">
                  <div className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-[100%]" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
