import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { ProjectScreenshot } from '../../types/portfolio'

interface GalleryProps {
  title: string
  images: ProjectScreenshot[]
}

export function Gallery({ title, images }: GalleryProps) {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const current = images[index] ?? images[0]
  const multiple = images.length > 1

  useEffect(() => {
    const box = viewport.current
    if (box) {
      box.scrollTop = 0
      box.scrollLeft = Math.max(0, (box.scrollWidth - box.clientWidth) / 2)
    }
  }, [index, zoom])

  useEffect(() => {
    const node = dialog.current
    if (!node) return
    function handleBackdropClick(event: MouseEvent) {
      if (event.target === node) node?.close()
    }
    node.addEventListener('click', handleBackdropClick)
    return () => node.removeEventListener('click', handleBackdropClick)
  }, [])

  function select(next: number) {
    setZoom(false)
    setIndex((next + images.length) % images.length)
  }

  return (
    <div className={'gallery gallery-' + (multiple ? 'series' : 'single')}>
      <button
        ref={trigger}
        className="preview" type="button"
        aria-label={'Enlarge ' + title + ' ' + (current.label ?? 'screenshot')}
        aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}
      >
        <img src={current.src} alt={current.alt} width={current.width} height={current.height} loading="lazy" decoding="async" />
        <span className="expand-mark"><Maximize2 size={17} aria-hidden="true" /></span>
      </button>
      {multiple && (
        <div className="gallery-switch" role="group" aria-label={title + ' screenshots'}>
          {images.map((shot, i) => (
            <button type="button" key={shot.src} onClick={() => select(i)} aria-pressed={index === i}>
              {shot.label}
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={dialog} closedby="any" className="lightbox" aria-label={title + ' image viewer'}
        onClose={() => {
          setZoom(false)
          trigger.current?.focus({ preventScroll: true })
        }}
        onKeyDown={event => {
          if (zoom) {
            const dx = Number(event.key === 'ArrowRight') - Number(event.key === 'ArrowLeft')
            const dy = Number(event.key === 'ArrowDown') - Number(event.key === 'ArrowUp')
            if (dx || dy) {
              event.preventDefault()
              viewport.current?.scrollBy(dx * 80, dy * 80)
            }
            return
          }
          if (!multiple) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            select(index + (event.key === 'ArrowLeft' ? -1 : 1))
          }
        }}
      >
        <div className="lightbox-head">
          <strong>{title}</strong>
          <button type="button" className="icon-button" onClick={() => setZoom(!zoom)}
            aria-label={zoom ? 'Fit image' : 'Zoom in'}>
            {zoom ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
          </button>
          <button type="button" className="icon-button" aria-label="Close viewer" onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div
          className={zoom ? 'image-viewport magnified' : 'image-viewport'}
          ref={viewport}
          tabIndex={zoom ? 0 : undefined}
          role={zoom ? 'region' : undefined}
          aria-label={zoom ? title + ' magnified image' : undefined}
        >
          <img src={current.src} alt={current.alt} width={current.width} height={current.height} loading="lazy" decoding="async" />
        </div>
        <div className="lightbox-foot">
          <p aria-live="polite" aria-atomic="true">
            {multiple && <strong>{current.label} · {index + 1} of {images.length}. </strong>}
            {current.caption}
          </p>
          {multiple && (
            <div className="lightbox-nav">
              <button className="icon-button" type="button" aria-label="Previous image" onClick={() => select(index - 1)}>
                <ChevronLeft aria-hidden="true" />
              </button>
              <button className="icon-button" type="button" aria-label="Next image" onClick={() => select(index + 1)}>
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  )
}
