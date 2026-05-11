'use client'
import { useState } from 'react'
import Landing from '@/components/Landing'
import AnniversaryReveal from '@/components/AnniversaryReveal'
import CakeSection from '@/components/CakeSection'
import GiftBox from '@/components/GiftBox'
import MemoryWall from '@/components/MemoryWall'

export default function Page() {
  const [page, setPage] = useState(0)
  const next = () => setPage((p) => p + 1)

  return (
    <>
      {page === 0 && <Landing next={next} />}
      {page === 1 && <AnniversaryReveal next={next} />}
      {page === 2 && <CakeSection next={next} />}
      {page === 3 && <GiftBox next={next} />}
      {page === 4 && <MemoryWall />}
    </>
  )
}