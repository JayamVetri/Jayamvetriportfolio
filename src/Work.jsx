import { useEffect, useRef, useState } from 'react'
import { file } from './content'
import { banners, brochures, movies, oppo, paintings, posters, social, villas } from './designs'

function Piece({ list, index, open }) {
  const p = list[index]
  return (
    <button className="piece" style={{ '--ratio': p.w / p.h }} onClick={() => open(list, index)} aria-label={`Enlarge ${p.title}`}>
      <img src={file(`work/${p.id}-s.webp`)} alt={p.title} width={p.w} height={p.h} loading="lazy" />
    </button>
  )
}

const pieces = (list, open) =>
  list.map((p, i) => <Piece key={p.id} list={list} index={i} open={open} />)

function Viewer({ view, setView }) {
  const ref = useRef(null)
  useEffect(() => {
    if (view && !ref.current.open) ref.current.showModal()
  }, [view])
  const step = (n) => setView((v) => ({ ...v, index: (v.index + n + v.list.length) % v.list.length }))
  const keys = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  const p = view?.list[view.index]
  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label="Design viewer"
      onClose={() => setView(null)}
      onKeyDown={keys}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {p && (
        <>
          <img key={p.id} src={file(`work/${p.id}.webp`)} alt={p.title} width={p.w} height={p.h} />
          <div className="viewer-bar">
            <p aria-live="polite">{p.title}</p>
            <button onClick={() => step(-1)}>Previous</button>
            <button onClick={() => step(1)}>Next</button>
            <button onClick={() => ref.current.close()}>Close</button>
          </div>
        </>
      )}
    </dialog>
  )
}

// OPPO posters, one in front at a time, with numbered pages
function Oppo({ open }) {
  const [page, setPage] = useState(0)
  const touchX = useRef(null)
  const n = oppo.length
  const go = (i) => setPage((i + n) % n)
  const swipe = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) go(page + (dx < 0 ? 1 : -1))
  }
  return (
    <section className="oppo" id="work">
      <h2>OPPO campaigns</h2>
      <div className="deck" onTouchStart={(e) => { touchX.current = e.touches[0].clientX }} onTouchEnd={swipe}>
        {oppo.map((p, i) => {
          // Distance from the front poster, wrapping round the ends
          const d = ((i - page + n + Math.floor(n / 2)) % n) - Math.floor(n / 2)
          return (
            <button
              key={p.id}
              className="card"
              style={{ '--d': d, '--far': Math.abs(d), zIndex: n - Math.abs(d) }}
              data-hidden={Math.abs(d) > 2}
              tabIndex={d === 0 ? 0 : -1}
              aria-hidden={d !== 0}
              aria-label={`Enlarge ${p.title}`}
              onClick={() => (d === 0 ? open(oppo, i) : go(i))}
            >
              <img src={file(`work/${p.id}-s.webp`)} alt="" width={p.w} height={p.h} loading="lazy" />
            </button>
          )
        })}
      </div>
      <p className="deck-title" aria-live="polite">{oppo[page].title}</p>
      <nav className="pages" aria-label="OPPO posters">
        <button onClick={() => go(page - 1)}>Previous</button>
        <div>
          {oppo.map((p, i) => (
            <button key={p.id} aria-label={`Poster ${i + 1}`} aria-current={i === page ? 'page' : undefined} onClick={() => go(i)}>{i + 1}</button>
          ))}
        </div>
        <button onClick={() => go(page + 1)}>Next</button>
      </nav>
    </section>
  )
}

// Posters pasted edge to edge, like a street wall
function Posters({ open }) {
  return <section className="posters" aria-label="More posters">{pieces(posters, open)}</section>
}

// A feed grid, with the heading taking two of its squares
function Social({ open }) {
  return (
    <section className="social" id="social">
      <h2>Made for the feed</h2>
      {pieces(social, open)}
    </section>
  )
}

// One painting on show, the rest on a palette beside it
function Paintings({ open }) {
  const [i, setI] = useState(0)
  return (
    <section className="paintings" id="paintings">
      <div className="easel"><Piece list={paintings} index={i} open={open} /></div>
      <div className="palette">
        <h2>Digital paintings</h2>
        <div role="group" aria-label="Choose a painting">
          {paintings.map((p, n) => (
            <button key={p.id} aria-pressed={n === i} aria-label={p.title} onClick={() => setI(n)}>
              <img src={file(`work/${p.id}-s.webp`)} alt="" width="200" height="200" loading="lazy" />
            </button>
          ))}
        </div>
        <p aria-live="polite">{paintings[i].title}</p>
      </div>
    </section>
  )
}

// A reel that scrolls sideways
function Movies({ open }) {
  const reel = useRef(null)
  const scroll = (way) => reel.current.scrollBy({ left: way * reel.current.clientWidth * 0.7, behavior: 'smooth' })
  return (
    <section className="movies" id="movies">
      <div className="movies-head">
        <h2>Movie posters</h2>
        <div className="pages">
          <button onClick={() => scroll(-1)}>Previous</button>
          <button onClick={() => scroll(1)}>Next</button>
        </div>
      </div>
      <div className="reel" ref={reel}>{pieces(movies, open)}</div>
    </section>
  )
}

// Banners hung at different points across the street
function Banners({ open }) {
  return (
    <section className="banners" id="banners">
      <h2>Banners</h2>
      <div className="hung">{pieces(banners, open)}</div>
      <div className="villas">{pieces(villas, open)}</div>
    </section>
  )
}

// Two brochures left on a table
function Brochures({ open }) {
  return (
    <section className="brochures" id="brochures">
      <h2>Brochures</h2>
      {pieces(brochures, open)}
    </section>
  )
}

export default function Work({ children }) {
  const [view, setView] = useState(null)
  const open = (list, index) => setView({ list, index })
  return (
    <>
      <Oppo open={open} />
      <Posters open={open} />
      {children}
      <Social open={open} />
      <Paintings open={open} />
      <Movies open={open} />
      <Banners open={open} />
      <Brochures open={open} />
      <Viewer view={view} setView={setView} />
    </>
  )
}
