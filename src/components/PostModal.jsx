import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Reader for a single blog post (reuses the modal look from the resume viewer).
export default function PostModal({ post, onClose }) {
  const closeBtn = useRef(null)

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

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={post.title} onClick={onClose}>
      <div className="mbox post" onClick={(e) => e.stopPropagation()}>
        <div className="mbar">
          <b>Blog</b>
          <button ref={closeBtn} className="mclose" onClick={onClose} aria-label="Close article"><X size={18} /></button>
        </div>
        <article className="mscroll pbody">
          <small className="ptype">{post.tag} · {post.date} · {post.read} read</small>
          <h2>{post.title}</h2>
          {post.body.map((para, i) => <p key={i}>{para}</p>)}
        </article>
      </div>
    </div>
  )
}