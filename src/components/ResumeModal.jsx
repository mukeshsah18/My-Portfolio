import { useEffect, useRef, useState } from 'react'
import { Download, ExternalLink, X } from 'lucide-react'

// Shows the resume right on the page by drawing each PDF page with pdf.js.
// Works on every browser and phone (unlike <iframe>/<object> PDF embeds).
export default function ResumeModal({ src, onClose }) {
  const closeBtn = useRef(null)
  const pagesRef = useRef(null)
  const [state, setState] = useState('loading') // loading | ready | error

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  useEffect(() => {
    let cancelled = false
      ; (async () => {
        try {
          const pdfjs = await import("pdfjs-dist");

          pdfjs.GlobalWorkerOptions.workerSrc = new URL(
            "pdfjs-dist/build/pdf.worker.min.mjs",
            import.meta.url
          ).toString();
          const pdf = await pdfjs.getDocument({ url: src }).promise
          const box = pagesRef.current
          if (cancelled || !box) return
          box.innerHTML = ''
          const width = box.clientWidth - 24
          const dpr = Math.min(window.devicePixelRatio || 1, 2)
          for (let n = 1; n <= pdf.numPages; n++) {
            const page = await pdf.getPage(n)
            if (cancelled) return
            const base = page.getViewport({ scale: 1 })
            const scale = Math.min(width / base.width, 2) // cap so it isn't huge on wide screens
            const vp = page.getViewport({ scale: scale * dpr })
            const canvas = document.createElement('canvas')
            canvas.width = vp.width
            canvas.height = vp.height
            canvas.style.width = `${vp.width / dpr}px`
            canvas.style.height = `${vp.height / dpr}px`
            canvas.className = 'mpage'
            box.appendChild(canvas)
            await page.render({ canvasContext: canvas.getContext('2d'), canvas, viewport: vp }).promise
            if (n === 1) setState('ready')
          }
        } catch (err) {
          console.error('Resume viewer error:', err)
          if (!cancelled) setState('error')
        }
      })()
    return () => { cancelled = true }
  }, [src])

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Resume" onClick={onClose}>
      <div className="mbox" onClick={(e) => e.stopPropagation()}>
        <div className="mbar">
          <b>Resume</b>
          <div className="mact">
            <a className="btn plain sm" href={src} download="Mukesh_Resume.pdf"><Download size={15} /> <span>Download</span></a>
            <a className="btn out plain sm" href={src} target="_blank" rel="noreferrer"><ExternalLink size={15} /> <span>New tab</span></a>
            <button ref={closeBtn} className="mclose" onClick={onClose} aria-label="Close resume"><X size={18} /></button>
          </div>
        </div>
        <div className="mscroll">
          {state === 'loading' && <div className="mfall"><i className="spin" /><p>Loading resume…</p></div>}
          {state === 'error' && (
            <div className="mfall">
              <p>Couldn't show the resume here.</p>
              <a className="btn plain" href={src} target="_blank" rel="noreferrer">Open resume in a new tab</a>
            </div>
          )}
          <div ref={pagesRef} className="mpages" />
        </div>
      </div>
    </div>
  )
}
