'use client'

import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'

export default function CakeSection({ next }: { next: () => void }) {
  const [blown, setBlown] = useState(false)
  const [cut, setCut] = useState(false)
  const [showBlowNote, setShowBlowNote] = useState(false)

  const animationFrameRef = useRef<number | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const blowNoteTimeoutRef = useRef<number | null>(null)

  const stopBlowDetection = () => {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }

    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null

    audioContextRef.current?.close().catch(() => {})
    audioContextRef.current = null
  }

  useEffect(() => {
    return () => {
      if (blowNoteTimeoutRef.current !== null) {
        window.clearTimeout(blowNoteTimeoutRef.current)
      }

      stopBlowDetection()
    }
  }, [])

  const detectBlow = async () => {
    setShowBlowNote(true)

    if (blowNoteTimeoutRef.current !== null) {
      window.clearTimeout(blowNoteTimeoutRef.current)
    }

    blowNoteTimeoutRef.current = window.setTimeout(() => {
      setShowBlowNote(false)
      blowNoteTimeoutRef.current = null
    }, 5000)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      })

      const audioContext = new AudioContext()
      const analyser = audioContext.createAnalyser()
      const microphone = audioContext.createMediaStreamSource(stream)

      streamRef.current = stream
      audioContextRef.current = audioContext

      microphone.connect(analyser)

      const dataArray = new Uint8Array(analyser.frequencyBinCount)

      const checkVolume = () => {
        analyser.getByteFrequencyData(dataArray)

        const volume =
          dataArray.reduce((a, b) => a + b) / dataArray.length

        if (volume > 40) {
          setBlown(true)
          setShowBlowNote(false)
          stopBlowDetection()
        } else {
          animationFrameRef.current =
            requestAnimationFrame(checkVolume)
        }
      }

      checkVolume()
    } catch {
      setBlown(true)
      setShowBlowNote(false)
    }
  }

  const cutCake = () => {
    setCut(true)

    confetti({
      particleCount: 220,
      spread: 120,
      origin: { y: 0.72 },
    })
  }

  return (
    <section className="app-screen screen-center romantic-screen bg-gradient-to-b from-[#140607] via-[#6b1f20] to-[#17070f]">
      <div className="content-stack">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-100/80 sm:text-base">
          Candlelight for you
        </p>

        <h1 className="headline-lg text-amber-100">
          Make A Wish, Mumma & Papa
        </h1>

        <img
          src={cut ? '/cake2-cut.png' : '/cake2-full.png'}
          alt="Anniversary cake"
          style={{
            width: '100%',
            maxWidth: '420px',
            objectFit: 'contain',
            filter:
              'drop-shadow(0 26px 48px rgba(0,0,0,0.48))',
          }}
        />

        {!blown ? (
          <>
            <button
              onClick={detectBlow}
              className="action-button bg-amber-300 text-[#35110c]"
            >
              Blow Candles
            </button>

            {showBlowNote && (
              <p className="max-w-md rounded-full bg-white/12 px-5 py-3 text-sm font-bold leading-6 text-amber-50 shadow-xl backdrop-blur sm:text-base">
                Blow onto the mic in real life, Maa & Papa 🕯️
              </p>
            )}
          </>
        ) : (
          <button
            onClick={cutCake}
            className="action-button bg-rose-500 text-white"
          >
            Cut Cake
          </button>
        )}
      </div>

      {cut && (
        <button
          onClick={() => {
            stopBlowDetection()
            next()
          }}
          className="continue-button"
        >
          Continue
        </button>
      )}
    </section>
  )
}