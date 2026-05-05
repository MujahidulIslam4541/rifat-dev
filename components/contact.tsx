"use client"

import React from "react"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"
import RippleButton from "@/components/ripple-button"

export default function Contact() {
  const [sending, setSending] = React.useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = f.get("name")
    const email = f.get("email")
    const message = f.get("message")
    const mailto = `mailto:hello@rifat.dev?subject=${encodeURIComponent("Contact from " + name)}&body=${encodeURIComponent(
      `${message}\n\n— ${name} <${email}>`
    )}`
    setSending(true)
    window.location.href = mailto
    setTimeout(() => setSending(false), 800)
  }

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto px-6" style={{ maxWidth: "1440px" }}>
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-2 text-3xl font-bold text-white">Contact</h2>
            <p className="text-gray-400">
              Let’s build something useful together
            </p>
          </motion.div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-gray-700/50 bg-linear-to-br from-gray-900/80 to-gray-800/40 p-5 shadow-lg shadow-black/10">
              <div
                className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-6"
                style={{ minHeight: "260px" }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.28),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.18),transparent_30%)]" />

                <div
                  className="relative flex h-full items-end"
                  style={{ minHeight: "260px" }}
                >
                  <div className="grid w-full grid-cols-4 gap-2">
                    {["✉", "☎", "@", "✦"].map((symbol, index) => (
                      <div
                        key={symbol}
                        className="flex h-24 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-3xl text-white shadow-lg backdrop-blur-sm"
                        style={{ animationDelay: `${index * 120}ms` }}
                      >
                        {symbol}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-gray-700/50 bg-linear-to-br from-gray-900/60 to-gray-800/30 p-6 backdrop-blur-sm">
              <ContactInfoRow
                icon={Phone}
                label="Phone"
                value="+8801853744541"
              />
              <ContactInfoRow
                icon={Mail}
                label="E-mail"
                value="mirifat4541@gmail.com"
              />
              <ContactInfoRow
                icon={MapPin}
                label="Location"
                value="Noakhali, Chittagong, Bangladesh"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-gray-700/50 bg-linear-to-br from-gray-900/70 to-gray-800/40 p-6 shadow-lg shadow-black/10 backdrop-blur-sm lg:p-8">
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white">Send a message</h3>
              <p className="mt-2 text-sm text-gray-400">
                Use the form below and I’ll get back to you.
              </p>
            </motion.div>

            <form onSubmit={onSubmit} className="mt-8 grid gap-5">
              <FormField
                label="Name"
                name="name"
                placeholder="Enter your name"
              />
              <FormField
                label="E-mail"
                name="email"
                type="email"
                placeholder="Enter your e-mail"
              />
              <FormField
                label="Subject"
                name="subject"
                placeholder="Enter your subject"
              />
              <div>
                <label className="mb-2 block text-sm font-medium tracking-wide text-gray-200 uppercase">
                  Your Message
                </label>
                <textarea
                  name="message"
                  required
                  placeholder="Enter your message"
                  className="w-full rounded-2xl border border-gray-700/60 bg-gray-950/60 px-4 py-3 text-gray-100 transition outline-none placeholder:text-gray-500 focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20"
                  style={{ minHeight: "160px" }}
                />
              </div>

              <div className="pt-2">
                <RippleButton
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-2xl py-4 text-base font-semibold"
                >
                  {sending ? "Sending…" : "Send Message"}
                </RippleButton>
              </div>

              <div className="text-sm text-gray-400">
                Or reach me on{" "}
                <a
                  className="text-blue-400 underline decoration-blue-400/60 underline-offset-4"
                  href="https://github.com/mujahidulislamrifat"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>{" "}
                or{" "}
                <a
                  className="text-blue-400 underline decoration-blue-400/60 underline-offset-4"
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                .
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactInfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-4 border-b border-white/5 py-4 first:pt-0 last:border-b-0 last:pb-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-medium tracking-wide text-gray-400 uppercase">
          {label}
        </p>
        <p className="mt-1 text-base text-white">{value}</p>
      </div>
    </div>
  )
}

function FormField({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string
  name: string
  placeholder: string
  type?: string
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium tracking-wide text-gray-200 uppercase">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        className="w-full rounded-2xl border border-gray-700/60 bg-gray-950/60 px-4 py-3 text-gray-100 transition outline-none placeholder:text-gray-500 focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20"
      />
    </div>
  )
}
