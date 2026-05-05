import React from "react"

export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-6 py-8 text-sm text-muted-foreground">
      <div className="border-t border-muted/20 pt-4">
        © {new Date().getFullYear()} Mujahidul Islam Rifat. All rights reserved.
      </div>
    </footer>
  )
}
