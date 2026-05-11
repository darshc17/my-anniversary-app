'use client'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const stars = [
  { id: 1, left: '8%',  delay: 0,   duration: 10,   size: 32   },
  { id: 2, left: '18%', delay: 2.2, duration: 12,   size: 25.4 },
  { id: 3, left: '29%', delay: 1.1, duration: 9,    size: 29.8 },
  { id: 4, left: '43%', delay: 3.4, duration: 11,   size: 27.6 },
  { id: 5, left: '57%', delay: 0.8, duration: 10.5, size: 24.2 },
  { id: 6, left: '70%', delay: 2.8, duration: 12.5, size: 36.5 },
  { id: 7, left: '82%', delay: 1.7, duration: 9.5,  size: 20.9 },
  { id: 8, left: '93%', delay: 4.2, duration: 11.5, size: 28.7 },
]

const heartMessages = [
  'You two are my definition of love.',
  'Thank you for choosing each other — and us.',
  'Every good thing in me comes from watching you both.',
  'Your love story is my favorite one.',
  'You turned a house into a home, every single day.',
  'I saw what real partnership looks like — because of you.',
  'Growing old together looks beautiful on you two.',
  'My first understanding of love was you holding hands.',
  'Happy Anniversary, Maa & Papa. Always and forever. 🌹',
]

export default function AnniversaryReveal({ next }: { next: () => void }) {
  const [bursts, setBursts] = useState<{ id: number; x: string; y: string; message: string }[]>([])
  const burstIdRef = useRef(0)

  const releaseHearts = (starId: number, left: string) => {
    burstIdRef.current += 1
    const burst = {
      id: burstIdRef.current,
      x: left,
      y: `${20 + ((starId * 9) % 46)}%`,
      message: heartMessages[starId % heartMessages.length],
    }
    setBursts((curr) => [...curr.slice(-4), burst])
    window.setTimeout(() => {
      setBursts((curr) => curr.filter((item) => item.id !== burst.id))
    }, 3200)
  }

  return (
    <section className="app-screen screen-center romantic-screen overflow-hidden bg-gradient-to-b from-[#12070d] via-[#5b102d] to-[#190916]">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {stars.map((star) => (
          <motion.button
            key={star.id}
            type="button"
            aria-label="Release hearts"
            onClick={() => releaseHearts(star.id, star.left)}
            className="pointer-events-auto absolute top-[-12%] text-amber-100 drop-shadow-[0_0_12px_rgba(254,240,138,0.95)]"
            style={{ left: star.left, fontSize: star.size }}
            animate={{
              y: ['-12vh', '112vh'],
              x: [0, star.id % 2 === 0 ? 26 : -22, 0],
              rotate: [0, 180, 360],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            ★
          </motion.button>
        ))}

        {bursts.map((burst) => (
          <motion.div
            key={burst.id}
            className="absolute flex -translate-x-1/2 flex-col items-center gap-1 text-center"
            style={{ left: burst.x, top: burst.y }}
            initial={{ opacity: 0, scale: 0.7, y: 16 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.7, 1, 1, 0.9], y: [16, -8, -30] }}
            transition={{ duration: 3.2, ease: 'easeOut' }}
          >
            <div className="flex gap-2 text-2xl drop-shadow-[0_0_14px_rgba(251,207,232,0.9)] sm:text-3xl">
              <span>❤️</span><span>🌹</span><span>❤️</span>
            </div>
            <span className="max-w-[180px] rounded-full bg-white/12 px-4 py-2 text-xs font-bold text-rose-50 shadow-xl backdrop-blur sm:text-sm">
              {burst.message}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="content-stack relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 56 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.1 }}
          className="headline-xl text-rose-50 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
        >
          Happy Anniversary, Mumma &amp; Papa &hearts;
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="max-w-2xl text-base leading-7 text-rose-50/85 sm:text-xl sm:leading-8"
        >
          I made this tiny universe for the two people whose love built mine.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.15 }}
          className="max-w-md text-sm font-bold leading-6 text-amber-100/90 sm:text-base"
        >
          Click on each star to see what my heart says about you both.
        </motion.p>
      </div>

      <motion.button
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        onClick={next}
        className="continue-button"
      >
        Continue
      </motion.button>
    </section>
  )
}