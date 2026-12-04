import { useRef, useState } from 'react'
import about from './assets/about.webp'
import portrait from './assets/portrait.webp'
import { contact, file, formats, jobs, sections, tools } from './content'
import Header from './Header'
import Work from './Work'
import { banners, movies, oppo, paintings, posters, social } from './designs'

// Each letter is its own element so they can rise one after another
const letters = (word) => [...word].map((c, i) => <span key={i} style={{ '--i': i }} aria-hidden="true">{c}</span>)

function Hero() {
  return (
    <section className="hero" id="top">
      <h1 aria-label="Vetrivel">{letters('Vetrivel')}</h1>
      <img className="hero-photo" src={portrait} width="627" height="969" alt="Vetrivel, smiling with arms crossed" fetchPriority="high" />
      <div className="hero-copy">
        <p>Graphic designer in Coimbatore. Branding, social media, advertising and print.</p>
        <a className="button" href="#work">See my work</a>
      </div>
      <p className="hero-tamil" lang="ta" aria-hidden="true">வெற்றிவேல்</p>
    </section>
  )
}

const strip = [posters[0], social[0], oppo[6], paintings[1], movies[1], social[2], oppo[4], banners[2], paintings[0], social[4], movies[3], oppo[1]]

// A row of work that slides sideways as the page scrolls
function Strip() {
  return (
    <div className="strip" aria-hidden="true">
      <div>
        {strip.map((p) => <img key={p.id} src={file(`work/${p.id}-s.webp`)} alt="" width={p.w} height={p.h} />)}
      </div>
    </div>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about-photo"><img src={about} width="1000" height="1000" alt="Vetrivel in a black shirt" /></div>
      <h2>I turn ideas into designs people stop for.</h2>
      <p>
        I enjoy taking what a business wants to say and making it something its audience
        will look at and understand. That has meant brand work, social media, advertising
        and a lot of print.
      </p>
      <p>
        I’m used to working directly with clients, running several projects at once and
        delivering on the deadline. I keep learning, and I keep an eye on where design is going.
      </p>
    </section>
  )
}

function Formats() {
  const [active, setActive] = useState(formats[0])
  return (
    <section className="formats" id="formats">
      <div className="formats-head">
        <h2>One idea, every size</h2>
        <p>A design has to work on the roadside and on a phone. Pick a size and watch this ad for myself rearrange.</p>
      </div>
      <div className="stage">
        <div className={`board board-${active.id}`} style={{ '--r': active.ratio }}>
          <div className="ad">
            <p className="ad-line">Make them look twice.</p>
            <img src={portrait} alt="" />
            <p className="ad-sign"><b>Vetrivel M</b><br />Graphic designer<br />{contact.phone}</p>
          </div>
        </div>
      </div>
      <div className="format-picker" role="group" aria-label="Format">
        {formats.map((f) => (
          <button key={f.id} aria-pressed={f === active} onClick={() => setActive(f)}>
            <b>{f.name}</b>
            <span>{f.size}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section className="experience" id="experience">
      <h2 className="sr-only">Experience</h2>
      {jobs.map((job, i) => (
        <article key={job.company} className={i === open ? 'job is-open' : 'job'}>
          <h3>
            <button aria-expanded={i === open} aria-controls={`job-${i}`} onClick={() => setOpen(i)}>
              <span className="job-short">{job.short}</span>
              <span className="job-years">{job.years}</span>
            </button>
          </h3>
          <div className="job-body" id={`job-${i}`}>
            <p className="job-role">{job.role}</p>
            <p className="job-company">{job.company}</p>
            <p>{job.text}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

function Sticker({ name, index }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const start = useRef(null)
  const down = (e) => {
    // Touch is left alone so that the page still scrolls.
    if (e.pointerType === 'touch' || e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    start.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
  }
  const move = (e) => {
    if (start.current) setPos({ x: e.clientX - start.current.x, y: e.clientY - start.current.y })
  }
  const up = () => { start.current = null }
  return (
    <li
      className={`sticker sticker-${index}`}
      style={{ translate: `${pos.x}px ${pos.y}px` }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      <span>{name}</span>
    </li>
  )
}

function Tools() {
  return (
    <section className="tools" id="tools">
      <h2>What I work with</h2>
      <p className="drag-hint">The stickers move. Drag one.</p>
      <ul>{tools.map((t, i) => <Sticker key={t} name={t} index={i} />)}</ul>
    </section>
  )
}

function Education() {
  return (
    <section className="education" id="education">
      <h2>Education</h2>
      <div className="step step-1">
        <h3>HSC</h3>
        <p><b>Higher Secondary</b>Government Boys Higher Secondary School, Krishnagiri</p>
      </div>
      <div className="step step-2">
        <h3>BCA</h3>
        <p><b>Bachelor of Computer Applications</b>KG College of Arts and Science, Coimbatore</p>
      </div>
    </section>
  )
}

const needs = ['a poster', 'social media posts', 'a banner', 'a brochure', 'branding', 'something else']

function Contact() {
  const links = [
    { logo: 'gmail', name: 'Email', text: contact.email, href: `mailto:${contact.email}` },
    { logo: 'linkedin', name: 'LinkedIn', text: 'M Vetrivel', href: contact.linkedin, web: true },
    { logo: 'instagram', name: 'Instagram', text: '@vetrii_official', href: contact.instagram, web: true },
    { logo: 'phone', name: 'Phone', text: contact.phone, href: `tel:${contact.tel}` },
  ]

  const write = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Design work for ${f.get('business')}`)
    const body = encodeURIComponent(`Hi Vetrivel,\n\nI'm ${f.get('name')} and I need ${f.get('need')} for ${f.get('business')}.\n\n`)
    // Phones have a mail app. Many computers don't, so those get Gmail in a new tab.
    if (window.matchMedia('(pointer: coarse)').matches) {
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    } else {
      window.open(`https://mail.google.com/mail/?view=cm&to=${contact.email}&su=${subject}&body=${body}`, '_blank', 'noopener')
    }
  }

  return (
    <section className="contact" id="contact">
      <h2>Contact us</h2>
      <form onSubmit={write}>
        <p className="brief">
          Hi Vetrivel, I’m <input name="name" aria-label="Your name" placeholder="your name" autoComplete="name" required />{' '}
          and I need{' '}
          <select name="need" aria-label="What you need">{needs.map((n) => <option key={n}>{n}</option>)}</select>{' '}
          for <input name="business" aria-label="Your business" placeholder="your business" autoComplete="organization" required />
        </p>
        <button className="button">Write the email</button>
        <p className="brief-note">This opens an email with your sentence already in it.</p>
      </form>
      <ul>
        {links.map((l) => (
          <li key={l.logo}>
            <a href={l.href} {...(l.web && { target: '_blank', rel: 'noreferrer' })}>
              <img src={file(`logos/${l.logo}.svg`)} alt="" width="52" height="52" />
              <span><b>{l.name}</b>{l.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <p>Graphic designer<br />Coimbatore, India</p>
        <nav aria-label="Footer">
          {sections.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
        </nav>
        <p><a href={contact.resume} download>Download résumé</a><br /><a href="#top">Back to top</a></p>
      </div>
      <p className="footer-name" aria-hidden="true">{letters('Vetrivel')}</p>
      <p className="footer-copy">© {new Date().getFullYear()} Vetrivel M</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Strip />
        <About />
        <Work>
          <Formats />
        </Work>
        <Experience />
        <Tools />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
