'use client'
import { motion } from 'framer-motion'

export default function Landing({ next }: { next: () => void }) {
  return (
    <section className="app-screen screen-center romantic-screen bg-gradient-to-b from-[#1b0710] via-[#4a1024] to-[#0b0610]">
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-rose-300/10 to-transparent" />

      <div className="content-stack">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="headline-xl text-rose-50 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
        >
          The Two People
          <span className="block">Who Made Everything Possible &hearts;</span>
        </motion.h1>

        <p className="max-w-2xl text-base leading-7 text-rose-100/85 sm:text-xl sm:leading-8">
          A little love letter from your child, made just for the two of you.
        </p>

        <motion.button
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          onClick={next}
          className="action-button bg-rose-500 text-white"
        >
          Open With Love
        </motion.button>
      </div>
    </section>
  )
}