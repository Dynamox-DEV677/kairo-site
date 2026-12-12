import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * Company notice: Kairo Industries is taking a break; the apps stay up.
 *
 * A fixed bar above the nav. Its height is published as --notice-h so the
 * (fixed, inline-styled) nav can sit just below it. Dismissing it is
 * remembered per notice id, so changing NOTICE_ID shows a new notice again.
 */
const NOTICE_ID = 'kairo:notice:break-2026-12'
const PLAY_URL = 'https://play.google.com/store/apps/details?id=app.kairo.kyno'
const EMAIL = 'kairoindustries.cor@gmail.com'

export function BreakNotice() {
  const [open, setOpen] = useState(() => {
    try { return localStorage.getItem(NOTICE_ID) !== 'dismissed' } catch { return true }
  })
  const [expanded, setExpanded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    const el = ref.current
    if (!open || !el) { root.style.setProperty('--notice-h', '0px'); return }
    const set = () => root.style.setProperty('--notice-h', `${el.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => { ro.disconnect(); root.style.setProperty('--notice-h', '0px') }
  }, [open])

  useEffect(() => {
    if (!expanded) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setExpanded(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [expanded])

  if (!open) return null

  const dismiss = () => {
    try { localStorage.setItem(NOTICE_ID, 'dismissed') } catch { /* private mode */ }
    setOpen(false)
  }

  return (
    <div ref={ref} className="break-notice" role="region" aria-label="Company notice">
      <style>{CSS}</style>
      <div className="bn-row">
        <span className="bn-dot" aria-hidden="true" />
        <p className="bn-line">
          <strong>Kairo Industries is taking a break.</strong>{' '}
          <span className="bn-sub">Kyno and our other apps stay online and available.</span>
        </p>
        <button
          type="button"
          className="bn-btn"
          aria-expanded={expanded}
          aria-controls="bn-detail"
          onClick={() => setExpanded(v => !v)}
        >
          {expanded ? 'Close' : 'Read the notice'}
        </button>
        <button type="button" className="bn-x" aria-label="Dismiss notice" onClick={dismiss}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {expanded && (
        <div id="bn-detail" className="bn-detail">
          <p className="bn-kicker">Notice · December 2026</p>
          <h2 className="bn-title">We're pausing for a while.</h2>
          <p>
            Kairo Industries is stepping back from new work for a period of time. We are not
            launching new products or features while we are away.
          </p>
          <p>
            Our apps are staying. Kyno remains live on Google Play and on the web, and our
            other products remain available. We will keep them running throughout the break,
            and your accounts and data are unaffected.
          </p>
          <p>
            Thank you to everyone who has used, tested and supported what we build. We will
            share an update here when we return.
          </p>
          <div className="bn-actions">
            <a href={PLAY_URL} target="_blank" rel="noreferrer" className="bn-link bn-primary">Kyno on Google Play</a>
            <a href={`mailto:${EMAIL}`} className="bn-link">{EMAIL}</a>
          </div>
          <p className="bn-sign">— Darshan, Founder &amp; CEO, Kairo Industries</p>
        </div>
      )}
    </div>
  )
}

const CSS = `
nav { top: var(--notice-h, 0px) !important; transition: top .3s var(--ease); }
.break-notice {
  position: fixed; inset: 0 0 auto 0; z-index: 600;
  background: rgba(11, 8, 16, .92);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--hair);
  box-shadow: 0 1px 0 rgba(124, 58, 237, .25), 0 10px 40px -20px rgba(124, 58, 237, .45);
  color: var(--white); font-family: var(--font);
}
.bn-row {
  display: flex; align-items: center; gap: 14px;
  padding: 10px max(20px, 4vw); max-width: 1440px; margin: 0 auto;
}
.bn-dot {
  flex: none; width: 7px; height: 7px; border-radius: 50%;
  background: var(--violet-soft); box-shadow: 0 0 12px var(--violet);
}
.bn-line { flex: 1; font-size: 13.5px; line-height: 1.45; letter-spacing: .01em; }
.bn-line strong { font-weight: 600; }
.bn-sub { color: var(--muted); }
.bn-btn {
  flex: none; font: inherit; font-size: 12.5px; font-weight: 500; letter-spacing: .02em;
  color: var(--white); background: var(--glass); cursor: pointer;
  border: 1px solid var(--hair); border-radius: 999px; padding: 6px 14px;
  transition: border-color .2s, background .2s;
}
.bn-btn:hover { border-color: rgba(167, 139, 250, .55); background: rgba(124, 58, 237, .12); }
.bn-x {
  flex: none; display: grid; place-items: center; width: 28px; height: 28px;
  color: var(--muted); background: none; border: 0; border-radius: 50%; cursor: pointer;
}
.bn-x:hover { color: var(--white); background: var(--glass); }
.bn-btn:focus-visible, .bn-x:focus-visible, .bn-link:focus-visible {
  outline: 2px solid var(--violet-soft); outline-offset: 2px;
}
.bn-detail {
  max-width: 680px; margin: 0 auto; padding: 8px max(20px, 4vw) 22px;
  font-size: 15px; line-height: 1.65; color: #d9d5e6;
  max-height: calc(100vh - 80px); overflow-y: auto;
}
.bn-detail p + p { margin-top: 10px; }
.bn-kicker { font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--violet-soft); }
.bn-title { font-size: 24px; font-weight: 600; letter-spacing: -.01em; color: var(--white); margin: 6px 0 12px; }
.bn-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
.bn-link {
  font-size: 13px; color: var(--white); text-decoration: none;
  border: 1px solid var(--hair); border-radius: 999px; padding: 8px 16px;
}
.bn-link:hover { border-color: rgba(167, 139, 250, .55); }
.bn-primary { background: var(--violet); border-color: var(--violet); }
.bn-primary:hover { background: #8b4cf5; }
.bn-sign { margin-top: 16px; font-size: 13px; color: var(--muted); }
@media (max-width: 640px) {
  .bn-row { flex-wrap: wrap; gap: 8px 12px; padding-top: 9px; padding-bottom: 9px; }
  .bn-line { flex-basis: calc(100% - 72px); font-size: 13px; }
  .bn-x { order: 2; }
  .bn-btn { order: 3; margin-left: 21px; }
  .bn-dot { margin-top: 1px; }
}
@media (prefers-reduced-motion: reduce) { nav { transition: none; } }
`
