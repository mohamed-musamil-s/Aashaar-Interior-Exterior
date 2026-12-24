'use client'

import { animate } from 'motion'
import { useEffect, useRef } from 'react'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import type { Work } from '@/content/works'
import { images } from '@/lib/images'
import { EASE, prefersStill } from '@/lib/motion'
import { publicFile } from '@/lib/public-file'

type Props = { list: Work[]; index: number; category: string; onMove: (by: number) => void; onClose: () => void }

export function Lightbox({ list, index, category, onMove, onClose }: Props) {
  const box = useRef<HTMLDialogElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const work = list[index]

  useEffect(() => {
    const dialog = box.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  useEffect(() => {
    if (!prefersStill())
      animate(media.current!.firstElementChild!, { opacity: [0, 1], scale: [0.97, 1] }, { duration: 0.45, ease: EASE })
  }, [index])

  return (
    <dialog
      ref={box}
      className="box"
      aria-label="Project"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return
        if (e.key === 'ArrowRight') onMove(1)
        if (e.key === 'ArrowLeft') onMove(-1)
      }}
    >
      <div className="box-media" ref={media}>
        {work.v ? (
          <video
            key={work.f}
            src={publicFile(`/video/${work.v}`)}
            poster={images[work.f].src}
            controls
            playsInline
            muted
            autoPlay={!prefersStill()}
          />
        ) : (
          <Photo key={work.f} name={work.f} alt={work.t} sizes="(max-width: 1100px) 94vw, 1100px" loading="eager" />
        )}
      </div>
      <div className="box-bar">
        <p aria-live="polite">
          <b>{work.t}</b>
          {category}, {index + 1} of {list.length}
        </p>
        <div className="arrows">
          <button aria-label="Previous project" onClick={() => onMove(-1)}>
            <Icon name="left" />
          </button>
          <button aria-label="Next project" className="next" onClick={() => onMove(1)}>
            <Icon name="right" />
          </button>
          <button className="close" aria-label="Close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
      </div>
    </dialog>
  )
}
