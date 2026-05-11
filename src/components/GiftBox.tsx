'use client'
import { motion } from 'framer-motion'

export default function GiftBox({ next }: { next: () => void }) {
  return (
    <section className="app-screen screen-center romantic-screen bg-gradient-to-b from-[#1c0a21] via-[#3b0b24] to-[#12070d]">
      <div className="content-stack">
        <motion.button
          animate={{ scale: [1, 1.045, 1] }}
          transition={{ repeat: Infinity, duration: 2.1 }}
          onClick={next}
          aria-label="Open gift"
          className="flex aspect-square w-[min(72vw,360px)] items-center justify-center rounded-[32px] border border-rose-200/40 bg-rose-500/20 leading-none text-rose-50 shadow-[0_28px_76px_rgba(0,0,0,0.46)]"
        >
          <span className="block translate-y-1 text-[clamp(9rem,44vw,21rem)] leading-none">
            &#127873;
          </span>
        </motion.button>

        <h1 className="headline-lg text-rose-200">
          Click To Reveal A Special Gift For You Both &hearts;
        </h1>
      </div>

      <button onClick={next} className="continue-button">
        Continue
      </button>
    </section>
  )
}