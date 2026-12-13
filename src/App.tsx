import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { RefObject, TouchEvent } from 'react'
import { SLIDES, CHAPTERS, plainTitle } from './course/slides'
import { SlideView, Rich, stepCount, printPageCount } from './course/ui'
import type { Slide } from './course/types'

const STAGE_W = 1920
const STAGE_H = 1080

function readHash(): number {
  const n = parseInt(window.location.hash.replace(/[^0-9]/g, ''), 10)
  return Number.isFinite(n) && n >= 1 && n <= SLIDES.length ? n - 1 : 0
}

function useStageScale(ref: RefObject<HTMLDivElement | null>) {
  const [scale, setScale] = useState(0.5)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const r = el.getBoundingClientRect()
      setScale(Math.max(0.1, Math.min(r.width / STAGE_W, r.height / STAGE_H)))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return scale
}

function NotesBody({ n }: { n: NonNullable<Slide['notes']> }) {
  const rows: [string, string | undefined][] = [
    ['Objectif', n.objectif],
    ['Question orale', n.question],
    ['Réponse attendue', n.reponse],
    ['Conseil', n.conseil],
    ['Transition', n.transition],
    ['Durée estimée', n.duree ? `≈ ${n.duree} min` : undefined],
  ]
  return (
    <dl className="notes-body">
      {rows.map(([k, v]) => v ? <div key={k}><dt>{k}</dt><dd>{v}</dd></div> : null)}
    </dl>
  )
}

export default function App() {
  const [current, setCurrent] = useState(readHash)
  const [step, setStep] = useState(0)
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set())
  const [overview, setOverview] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [printing, setPrinting] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const scale = useStageScale(wrapRef)
  const total = SLIDES.length

  const go = useCallback((i: number, atLastStep = false) => {
    const j = Math.max(0, Math.min(total - 1, i))
    setCurrent(j)
    setStep(atLastStep ? stepCount(SLIDES[j]) - 1 : 0)
  }, [total])
  // → / ← : d'abord les étapes de la diapo (panneaux progressifs), puis la diapo voisine
  const next = useCallback(() => {
    if (step < stepCount(SLIDES[current]) - 1) setStep(step + 1)
    else if (current < total - 1) go(current + 1)
  }, [current, step, total, go])
  const prev = useCallback(() => {
    if (step > 0) setStep(step - 1)
    else if (current > 0) go(current - 1, true)
  }, [current, step, go])
  const toggleReveal = useCallback((i: string) => {
    setRevealed(prev => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }, [])

  // URL #numéro ⇄ diapo courante
  useEffect(() => {
    const target = `#${current + 1}`
    if (window.location.hash !== target) window.history.replaceState(null, '', target)
  }, [current])
  useEffect(() => {
    const onHash = () => { setCurrent(readHash()); setStep(0) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    const onGoto = (e: Event) => {
      const d = (e as CustomEvent<{ chapter?: string; title?: string }>).detail ?? {}
      const i = d.title
        ? SLIDES.findIndex(s => plainTitle(s.title) === d.title)
        : SLIDES.findIndex(s => s.kind === 'chapter' && s.chapter === d.chapter)
      if (i >= 0) go(i)
    }
    window.addEventListener('slide-goto', onGoto)
    return () => window.removeEventListener('slide-goto', onGoto)
  }, [go])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else document.documentElement.requestFullscreen?.().catch(() => {})
  }, [])

  const printPages = useMemo(
    () => SLIDES.reduce((n, s) => n + printPageCount(s), 0),
    [],
  )

  const printAll = useCallback(() => {
    if (printing) return
    setPrinting(true)
  }, [printing])

  useEffect(() => {
    if (!printing) return
    const prevTitle = document.title
    document.title = 'POO-Java-cours'
    let cancelled = false
    const finish = () => {
      if (cancelled) return
      cancelled = true
      document.title = prevTitle
      window.setTimeout(() => setPrinting(false), 250)
    }
    const run = async () => {
      try { await document.fonts.ready } catch { /* ignore */ }
      await new Promise<void>(r => requestAnimationFrame(() => requestAnimationFrame(() => r())))
      const n = document.querySelectorAll('.print-page').length
      await new Promise(r => setTimeout(r, Math.min(6000, 200 + n * 6)))
      if (cancelled) return
      window.print()
    }
    run()
    window.addEventListener('afterprint', finish)
    const safety = window.setTimeout(finish, 180000)
    return () => {
      cancelled = true
      document.title = prevTitle
      window.clearTimeout(safety)
      window.removeEventListener('afterprint', finish)
    }
  }, [printing])

  // Clavier
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key
      if (overview) {
        if (k === 'Escape' || k === 'o' || k === 'O') setOverview(false)
        return
      }
      if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); next() }
      else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev() }
      else if (k === 'Home') go(0)
      else if (k === 'End') go(total - 1)
      else if (k === 's' || k === 'S') toggleReveal(`${current}:${step}`)
      else if (k === 'o' || k === 'O') setOverview(true)
      else if (k === 'n' || k === 'N') setNotesOpen(v => !v)
      else if (k === 'f' || k === 'F') toggleFullscreen()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, step, go, next, prev, overview, toggleReveal, toggleFullscreen, total])

  // Balayage tactile
  const touchX = useRef<number | null>(null)
  const onTouchStart = (e: TouchEvent) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 60) { if (dx < 0) next(); else prev() }
    touchX.current = null
  }

  const chapterStarts = useMemo(
    () => CHAPTERS.map(c => ({ ...c, start: SLIDES.findIndex(s => s.chapter === c.id) })),
    [],
  )
  const currentChapter = SLIDES[current].chapter

  return (
    <div className="shell">
      <div className="stage-wrap" ref={wrapRef} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="stage-outer" style={{ width: STAGE_W * scale, height: STAGE_H * scale }}>
          <div className="stage" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
            <SlideView
              key={current}
              slide={SLIDES[current]}
              index={current}
              total={total}
              revealed={revealed.has(`${current}:${step}`)}
              onReveal={() => toggleReveal(`${current}:${step}`)}
              step={step}
              onStep={setStep}
            />
          </div>
        </div>
      </div>

      <nav className="navbar">
        <button className="nav-btn" onClick={prev} disabled={current === 0 && step === 0} aria-label="Diapo précédente">←</button>
        <span className="nav-count">{current + 1} / {total}</span>
        <button className="nav-btn" onClick={next} disabled={current === total - 1 && step >= stepCount(SLIDES[current]) - 1} aria-label="Diapo suivante">→</button>
        <div className="nav-chapters">
          {chapterStarts.map(c => (
            <button
              key={c.id}
              className={`nav-chap ${c.id === currentChapter ? 'active' : ''}`}
              onClick={() => go(c.start)}
              title={c.label}
            >
              {c.short}
            </button>
          ))}
        </div>
        <div className="nav-tools">
          <button className="nav-tool" onClick={() => setOverview(true)} title="Plan (touche O)">Plan</button>
          <button className="nav-tool" onClick={toggleFullscreen} title="Plein écran (touche F)">Plein écran</button>
          <button className="nav-tool" onClick={printAll} disabled={printing} title="Imprimer / enregistrer en PDF">
            {printing ? 'PDF…' : 'PDF'}
          </button>
        </div>
        <div className="nav-progress" style={{ width: `${((current + 1) / total) * 100}%` }} />
      </nav>

      {notesOpen && (
        <aside className="notes-panel print-hide" aria-label="Notes enseignant">
          <div className="notes-head">
            <span>Notes · diapo {current + 1}</span>
            <button className="nav-tool" onClick={() => setNotesOpen(false)}>Fermer (N)</button>
          </div>
          {SLIDES[current].notes ? <NotesBody n={SLIDES[current].notes!} /> : <p className="notes-empty">Pas de notes pour cette diapo.</p>}
        </aside>
      )}

      {overview && (
        <div className="overview" onClick={() => setOverview(false)}>
          <div className="overview-panel" onClick={e => e.stopPropagation()}>
            <div className="overview-head">
              <h2>Plan du cours</h2>
              <button className="nav-tool" onClick={() => setOverview(false)}>Fermer</button>
            </div>
            <div className="overview-cols">
              {CHAPTERS.map(c => (
                <div key={c.id} className="overview-chap">
                  <h3>{c.label}</h3>
                  <ol>
                    {SLIDES.map((s, i) => s.chapter !== c.id ? null : (
                      <li key={i} className={i === current ? 'active' : ''}>
                        <button onClick={() => { go(i); setOverview(false) }}>
                          <span className="ov-n">{i + 1}</span>
                          <span className="ov-t"><Rich text={s.title} /></span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {printing && (
        <>
          <div className="print-banner print-hide" role="status">
            Préparation du PDF ({printPages} pages)… Dans la boîte de dialogue, choisissez
            <strong> Enregistrer au format PDF</strong>. Ne fermez pas l’onglet.
          </div>
          <div className="print-root">
            {SLIDES.flatMap((s, i) => Array.from({ length: printPageCount(s) }, (_, k) => (
              <div className="print-page" key={`${i}-${k}`}>
                <SlideView slide={s} index={i} total={total} revealed onReveal={() => {}} step={k} />
              </div>
            )))}
          </div>
        </>
      )}
    </div>
  )
}
