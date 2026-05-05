"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Movie Portal",
    desc: "A responsive movie discovery app with search and watchlist.",
    fullDesc:
      "A full-featured movie discovery application built with React and Tailwind CSS. Users can search for movies, view detailed information, add favorites to their watchlist, and explore trending movies using the TMDB API. The app features a modern UI with smooth animations and responsive design.",
    tech: ["React", "Tailwind", "TMDB API"],
    live: "#",
    repo: "#",
    img: "/projects/movie-portal.jpg",
  },
  {
    id: 2,
    title: "GlamGizmo (E-commerce)",
    desc: "E-commerce storefront with cart and checkout UX.",
    fullDesc:
      "A complete e-commerce platform built with the MERN stack. Features include product browsing, advanced filtering, shopping cart management, secure checkout, order tracking, and admin dashboard for inventory management. Integrated payment gateway for seamless transactions.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    live: "#",
    repo: "#",
    img: "/projects/glamgizmo.jpg",
  },
  {
    id: 3,
    title: "Job Portal",
    desc: "Fullstack job listing platform with application tracking.",
    fullDesc:
      "A professional job portal connecting employers and job seekers. Features include job posting, advanced search with filters, application tracking, profile management, and real-time notifications. Built with modern web technologies for optimal performance.",
    tech: ["React", "Node.js", "MongoDB", "Firebase"],
    live: "#",
    repo: "#",
    img: "/projects/job-portal.jpg",
  },
  {
    id: 4,
    title: "EduNest (Learning Platform)",
    desc: "Interactive learning management system with courses.",
    fullDesc:
      "A comprehensive e-learning platform providing course management, video streaming, progress tracking, and student-instructor interaction. Features include course creation tools, quiz modules, certificate generation, and real-time collaboration features.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    live: "#",
    repo: "#",
    img: "/projects/edunest.jpg",
  },
  {
    id: 5,
    title: "Food Sharing App",
    desc: "Community-driven platform for sharing leftover food.",
    fullDesc:
      "A mobile-responsive app connecting people to share surplus food and reduce waste. Features include geolocation-based food discovery, real-time chat, donation history, environmental impact tracking, and community ratings.",
    tech: ["React", "Firebase", "Google Maps API"],
    live: "#",
    repo: "#",
    img: "/projects/food-sharing.jpg",
  },
  {
    id: 6,
    title: "Easy Meals",
    desc: "Recipe discovery and meal planning application.",
    fullDesc:
      "A recipe discovery app with meal planning capabilities. Users can search recipes, create meal plans, generate shopping lists, and save favorite recipes. Features nutritional information and dietary filtering options.",
    tech: ["React", "API Integration", "Tailwind"],
    live: "#",
    repo: "#",
    img: "/projects/easy-meals.jpg",
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null)

  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-2 text-3xl font-bold text-white">Projects</h2>
          <p className="mb-12 text-gray-400">Featured works & case studies</p>
        </motion.div>

        {/* Projects Grid - 4 columns on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-xl border border-gray-700/50 bg-gray-800/30 backdrop-blur-sm transition-all duration-500 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20">
                {/* Image */}
                <div className="aspect-video w-full overflow-hidden bg-gray-900">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-white transition-colors group-hover:text-blue-400">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-400">
                    {project.desc}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-blue-500/20 bg-blue-500/10 px-2 py-1 text-xs text-blue-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links Preview */}
                  <div className="mt-3 flex gap-2 text-xs">
                    <span className="cursor-pointer text-blue-400 hover:underline">
                      View Details →
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Dialog */}
      <Dialog.Root
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <Dialog.Portal>
          {/* Overlay */}
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" />

          {/* Content */}
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border border-gray-700/50 bg-gray-900/95 p-8 backdrop-blur-xl"
            >
              {/* Close Button */}
              <Dialog.Close className="absolute top-4 right-4 rounded-lg p-1 transition-colors hover:bg-gray-800">
                <X className="h-5 w-5 text-gray-400 hover:text-white" />
              </Dialog.Close>

              {selectedProject && (
                <>
                  {/* Project Image */}
                  <div className="mb-6 aspect-video w-full overflow-hidden rounded-xl bg-gray-800">
                    <img
                      src={selectedProject.img}
                      alt={selectedProject.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Title & Description */}
                  <h2 className="mb-2 text-3xl font-bold text-white">
                    {selectedProject.title}
                  </h2>
                  <p className="mb-6 text-gray-400">
                    {selectedProject.fullDesc}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h3 className="mb-3 font-semibold text-white">
                      Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-blue-500/30 bg-blue-500/20 px-3 py-1 text-sm text-blue-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Link href={selectedProject.live}>
                      <button className="rounded-lg bg-blue-500 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-600">
                        View Live
                      </button>
                    </Link>
                    <Link href={selectedProject.repo}>
                      <button className="rounded-lg border-2 border-blue-500 px-6 py-2 font-medium text-blue-400 transition-colors hover:bg-blue-500 hover:text-white">
                        GitHub Repo
                      </button>
                    </Link>
                  </div>
                </>
              )}
            </motion.div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}
