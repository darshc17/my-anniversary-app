'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const memoryPhotos = [
  '/memories/m1.jpg',
  '/memories/m2.jpg',
  '/memories/m3.jpg',
  '/memories/m4.jpg',
  '/memories/m5.jpg',
  '/memories/m6.jpg',
  '/memories/m7.jpg',
  '/memories/m8.jpg',
  '/memories/m9.jpg',
  '/memories/m10.jpg',
  '/memories/m11.jpg',
  '/memories/m12.jpg',
  '/memories/m13.jpg',
  '/memories/m14.jpg',
  '/memories/m15.jpg',
  '/memories/m16.jpg',
  '/memories/m17.jpg',
  '/memories/m18.jpg',
  '/memories/m19.jpg',
  '/memories/m20.jpg',
  '/memories/m21.jpg',
  '/memories/m22.jpg',
  '/memories/m23.jpg',
  '/memories/m24.jpg',
  '/memories/m25.jpg',
  '/memories/m26.jpg',
  '/memories/m27.jpg',
  '/memories/m28.jpg',
  '/memories/m29.jpg',
  '/memories/m30.jpg',
  '/memories/m31.jpg',
  '/memories/m32.jpg',
  '/memories/m33.jpg',
  '/memories/m34.jpg',
  '/memories/m35.jpg',
  '/memories/m36.jpg',
  '/memories/m37.jpg',
  '/memories/m38.jpg',
  '/memories/m39.jpg',
  '/memories/m40.jpg',
  '/memories/m41.jpg',
  '/memories/m42.jpg',
  '/memories/m43.jpg',
]

export default function MemoryWall() {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio('/music/song1.mp3')

    audioRef.current.volume = 0.8

    audioRef.current.play().catch(() => {})

    return () => {
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [])

  return (
    <section className="min-h-screen w-full bg-gradient-to-b from-[#0d0410] via-[#2a0618] to-[#080310] px-4 py-10">

      {/* PHOTO WALL */}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-5 space-y-5">
        {memoryPhotos.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: i * 0.05,
              duration: 0.5,
            }}
            className="break-inside-avoid"
          >
            <img
              src={src}
              alt=""
              className="w-full rounded-2xl object-cover shadow-2xl border-4 border-white/10 hover:scale-[1.03] transition duration-300"
              style={{
                transform: `rotate(${(i % 5 - 2) * 1.5}deg)`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* TEXT */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1,
          duration: 1,
        }}
        className="mt-20 text-center"
      >
        <h1 className="text-5xl sm:text-7xl font-bold text-rose-100 drop-shadow-[0_0_30px_rgba(255,0,120,0.5)]">
          I Love You ❤️
        </h1>

        <p className="mt-4 text-lg text-rose-200/80">
          Mumma &amp; Papa — Happy Anniversary 🌹
        </p>
      </motion.div>
    </section>
  )
}