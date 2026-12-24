'use client'

import { useEffect, useState } from 'react'

/** This year. The page is built ahead of time, so the visitor's own clock corrects it after New Year. */
export function CurrentYear({ built }: { built: number }) {
  const [year, setYear] = useState(built)
  useEffect(() => {
    const correct = setTimeout(() => setYear(Math.max(built, new Date().getFullYear())))
    return () => clearTimeout(correct)
  }, [built])
  return year
}
