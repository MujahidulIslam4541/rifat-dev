"use client"

import React from "react"
import { cn } from "@/lib/utils"

interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline"
}

export default function RippleButton({
  children,
  className,
  variant = "primary",
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = React.useState<
    Array<{ id: number; x: number; y: number }>
  >([])
  const buttonRef = React.useRef<HTMLButtonElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current
    if (!button) return

    const rect = button.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const id = Date.now()
    setRipples((prev) => [...prev, { id, x, y }])

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 600)

    props.onClick?.(e)
  }

  const baseStyles =
    "relative overflow-hidden px-4 py-2 rounded-lg font-medium transition-all duration-300 active:scale-95"

  const variantStyles = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-gray-700 text-white hover:bg-gray-800",
    outline:
      "border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white",
  }

  return (
    <button
      ref={buttonRef}
      className={cn(baseStyles, variantStyles[variant], className)}
      onClick={handleClick}
      {...props}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="pointer-events-none absolute rounded-full bg-white/30"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 0,
            height: 0,
            animation: "ripple 0.6s ease-out",
          }}
        />
      ))}
      {children}
    </button>
  )
}
