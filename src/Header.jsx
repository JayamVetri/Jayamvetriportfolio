import { useEffect, useState } from 'react'
import logo from './assets/logo.webp'
import { contact, file, sections } from './content'
import { brochures, movies, oppo, paintings, social, villas } from './designs'

const work = [
  { href: '#work', name: 'OPPO campaigns', note: 'Festival and offer posters', pic: oppo[6] },
  { href: '#social', name: 'Social posts', note: 'Square designs for the feed', pic: social[0] },
  { href: '#paintings', name: 'Digital paintings', note: 'Portraits in colour', pic: paintings[0] },
  { href: '#movies', name: 'Movie posters', note: 'Film and fan posters', pic: movies[1] },
  { href: '#banners', name: 'Banners', note: 'Events and property', pic: villas[2] },
  { href: '#brochures', name: 'Brochures', note: 'Folded print pieces', pic: brochures[1] },
]

function Icon({ d }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export default function Header() {
  const [active, setActive] = useState('')
  const [raised, setRaised] = useState(false)
  const [open, setOpen] = useState(false)
  const [workOpen, setWorkOpen] = useState(false)

  useEffect(() => {
    const ids = [...sections.map(([id]) => id), 'contact']
    const update = () => {
      const line = window.innerHeight * 0.4
      setActive(ids.filter((id) => document.getElementById(id).getBoundingClientRect().top <= line).at(-1) ?? '')
      // Two different limits, so it doesn't flicker around one point
      setRaised((r) => window.scrollY > (r ? 16 : 64))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const close = () => {
    setOpen(false)
    setWorkOpen(false)
  }
  const isMouse = (e) => e.pointerType === 'mouse'

  return (
    <header className={`header${raised ? ' raised' : ''}${open ? ' is-open' : ''}`} onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="header-row" onClick={(e) => e.target.closest('a') && close()}>
        <a className="logo" href="#top"><img src={logo} alt="Vetrivel M" width="323" height="200" /></a>
        <nav id="menu" aria-label="Main">
          {sections.map(([id, name]) =>
            id === 'work' ? (
              <div
                key={id}
                className="drop"
                onPointerEnter={(e) => isMouse(e) && setWorkOpen(true)}
                onPointerLeave={(e) => isMouse(e) && setWorkOpen(false)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setWorkOpen(false)}
              >
                {/* With a mouse the menu is already open from hovering, so a click must not close it */}
                <button
                  className="link"
                  aria-expanded={workOpen}
                  aria-controls="work-menu"
                  aria-current={active === id ? 'true' : undefined}
                  onClick={(e) => setWorkOpen(isMouse(e.nativeEvent) || !workOpen)}
                >
                  {name} <Icon d="m6 9 6 6 6-6" />
                </button>
                <div className={workOpen ? 'drop-panel is-open' : 'drop-panel'} id="work-menu">
                  <div>
                    {work.map((w) => (
                      <a key={w.href} href={w.href}>
                        <img src={file(`work/${w.pic.id}-s.webp`)} alt="" width="56" height="56" />
                        <span><b>{w.name}</b>{w.note}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <a key={id} className="link" href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{name}</a>
            ),
          )}
        </nav>
        <div className="header-right">
          <a className="head-btn resume" href={contact.resume} download>
            <Icon d="M12 4v11M7 10l5 5 5-5M5 20h14" /> Résumé
          </a>
          <a className="head-btn cta" href="#contact">
            Contact <span><Icon d="M4.5 12h15M13.5 6l6 6-6 6" /></span>
          </a>
          <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <Icon d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 8h16M4 16h16'} />
          </button>
        </div>
      </div>
    </header>
  )
}
