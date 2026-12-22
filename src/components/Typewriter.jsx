import { useEffect, useState } from 'react'

// Types and deletes a list of words in a loop.
export default function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const [del, setDel] = useState(false)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduced) return
    const w = words[i]
    let t
    if (!del && n < w.length) t = setTimeout(() => setN(n + 1), 85)
    else if (!del) t = setTimeout(() => setDel(true), 1400)
    else if (n > 0) t = setTimeout(() => setN(n - 1), 45)
    else t = setTimeout(() => { setDel(false); setI((i + 1) % words.length) }, 250)
    return () => clearTimeout(t)
  }, [n, del, i, words, reduced])

  return (
    <span className="typed">
      {reduced ? words[0] : words[i].slice(0, n)}
      <span className="caret" aria-hidden="true" />
    </span>
  )
}
