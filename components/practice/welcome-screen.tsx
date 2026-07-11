"use client"

import { motion } from "motion/react"
import { PrimaryButton } from "./ui-kit"

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-full flex-col px-6 pb-10 pt-16">
      {/* Breathing mark */}
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative mb-14 flex h-40 w-40 items-center justify-center">
          <div className="animate-breathe absolute inset-0 rounded-full bg-sage-soft" />
          <div
            className="animate-breathe absolute inset-6 rounded-full bg-primary/25"
            style={{ animationDelay: "-2s" }}
          />
          <div className="relative h-16 w-16 rounded-full bg-primary/80" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-primary">Practice</p>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground">
            Find the right practice for this moment.
          </h1>
          <p className="mx-auto mt-5 max-w-xs text-pretty text-base leading-relaxed text-muted-foreground">
            Different moments ask for different things. We help you choose the practice most likely to help, right now.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <PrimaryButton onClick={onStart}>Get Started</PrimaryButton>
      </motion.div>
    </div>
  )
}
