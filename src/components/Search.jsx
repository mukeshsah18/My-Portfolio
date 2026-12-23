import { useEffect, useState } from 'react'
import { Search as SearchIcon, X } from 'lucide-react'

export default function Search({ items }) {
    const [open, setOpen] = useState(false)
    const [q, setQ] = useState('')
    const close = () => { setOpen(false); setQ('') }

    useEffect(() => {
        if (!open) return
        const onKey = (e) => e.key === 'Escape' && close()
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    const term = q.trim().toLowerCase()
    const results = items.filter((i) => `${i.title} ${i.type} ${i.words}`.toLowerCase().includes(term))

    return (
        <>
            <button className="round" onClick={() => setOpen(true)} aria-label="Search"><SearchIcon size={16} /></button>
            {open && (
                <div className="modal search" role="dialog" aria-modal="true" aria-label="Search" onClick={close}>
                    <div className="sbox" onClick={(e) => e.stopPropagation()}>
                        <div className="shead">
                            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects, articles, skills" />
                            <button className="round" onClick={close} aria-label="Close search"><X size={16} /></button>
                        </div>
                        <ul>
                            {results.map((i) => (
                                <li key={i.type + i.title}>
                                    <button onClick={() => { close(); i.go() }}><b>{i.title}</b><span>{i.type}</span></button>
                                </li>
                            ))}
                            {results.length === 0 && <li className="none">No results. Try another word.</li>}
                        </ul>
                    </div>
                </div>
            )}
        </>
    )
}