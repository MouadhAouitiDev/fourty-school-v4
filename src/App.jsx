import { createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import {
  Phone,
  Mail,
  MapPin,
  Eye,
  Check,
  BookOpen,
  TrendingUp,
  Rocket,
  Building2,
  MonitorPlay,
  ArrowUpRight,
  Navigation,
  Globe,
  ChevronDown,
  Quote,
  Flag,
  RotateCcw,
} from 'lucide-react'
import { centre, languages, formations, techDomains, strengths } from './config.js'
import { translations, shawqiQuote } from './i18n.js'
import { icons } from './icons.js'
import logo from './assets/logo.png'
import emblem from './assets/emblem.png'
import classroom from './assets/salle-informatique.webp'

const EASE = [0.22, 1, 0.36, 1]
const tel = (n) => `tel:${n.replace(/\s/g, '')}`

/* ---------- Langue ---------- */

const LangContext = createContext(null)
const useLang = () => useContext(LangContext)

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved && translations[saved]) return saved
  } catch {
    /* stockage indisponible */
  }
  const nav = (navigator.language || 'fr').slice(0, 2).toLowerCase()
  return translations[nav] ? nav : 'fr'
}

function LangSwitcher() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = languages.find((l) => l.code === lang)

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.key === 'Escape' || (e.type === 'pointerdown' && !ref.current?.contains(e.target))) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div className="lang" ref={ref}>
      <button
        className="lang__btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.ui.language} : ${current.label}`}
        onClick={() => setOpen(!open)}
      >
        <Globe size={17} aria-hidden="true" />
        <span>{current.short}</span>
        <ChevronDown size={15} aria-hidden="true" className={open ? 'lang__chev lang__chev--open' : 'lang__chev'} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            className="lang__menu"
            role="listbox"
            aria-label={t.ui.language}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            {languages.map((l) => (
              <li key={l.code}>
                <button
                  role="option"
                  aria-selected={l.code === lang}
                  lang={l.code}
                  className="lang__option"
                  onClick={() => {
                    setLang(l.code)
                    setOpen(false)
                  }}
                >
                  <span>{l.label}</span>
                  {l.code === lang && <Check size={16} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------- Utilitaires ---------- */

function PlatformLink({ className = 'btn btn--gold', children }) {
  const { t } = useLang()
  return (
    <a className={className} href={centre.platformUrl} target="_blank" rel="noopener noreferrer">
      <span>{children || t.ui.platform}</span>
    </a>
  )
}

function Reveal({ children, delay = 0, y = 28, className, as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

function SectionTitle({ title, intro, kicker }) {
  return (
    <div className="stitle">
      {kicker && <Reveal as="p" className="stitle__kicker">{kicker}</Reveal>}
      <Reveal as="h2" className="stitle__h">{title}</Reveal>
      {intro && <Reveal as="p" className="stitle__intro" delay={0.08}>{intro}</Reveal>}
    </div>
  )
}

function glow(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/* ---------- Barre de contact, progression, en-tête ---------- */

function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap topbar__inner">
        <div className="topbar__group">
          {centre.phones.map((p) => (
            <a key={p} href={tel(p)} className="topbar__item" dir="ltr">
              <Phone size={15} aria-hidden="true" />
              <span>{p}</span>
            </a>
          ))}
        </div>
        <div className="topbar__group">
          <a href={`mailto:${centre.email}`} className="topbar__item">
            <Mail size={15} aria-hidden="true" />
            <span>{centre.email}</span>
          </a>
          <a href={centre.mapsUrl} target="_blank" rel="noopener noreferrer" className="topbar__item">
            <MapPin size={15} aria-hidden="true" />
            <span dir="ltr">{centre.address}</span>
          </a>
        </div>
      </div>
    </div>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}

function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['#apropos', t.nav.about],
    ['#formations', t.nav.formations],
    ['#numerique', t.nav.tech],
    ['#valeurs', t.nav.values],
    ['#contact', t.nav.contact],
  ]

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="wrap header__inner">
        <a href="#top" className="brand" aria-label={`${centre.name}, ${t.ui.backToTop}`} dir="ltr">
          <img className="brand__mark" src={emblem} alt="" width="215" height="278" />
          <span className="brand__name">
            Fourti School
            <small>Formation</small>
          </span>
        </a>
        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Navigation">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header__actions">
          <LangSwitcher />
          <PlatformLink className="btn btn--gold btn--small" />
          <button
            className={`menu-btn ${open ? 'menu-btn--open' : ''}`}
            aria-expanded={open}
            aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}

/* ---------- Accueil ---------- */

const PILLAR_ICONS = [BookOpen, TrendingUp, Rocket]

function Hero() {
  const { t, lang } = useLang()
  const { scrollY } = useScroll()
  const orbitY = useTransform(scrollY, [0, 700], [0, 90])
  const words = t.hero.title.split(' ')

  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid-lines" aria-hidden="true" />

      <div className="wrap hero__grid">
        <div className="hero__text" key={lang}>
          <motion.p
            className="hero__baseline"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            {t.hero.baseline}
          </motion.p>

          <h1 aria-label={t.hero.title}>
            {words.map((w, i) => (
              <span className="word" key={i} aria-hidden="true">
                <motion.span
                  initial={{ y: '115%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.09 }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero__slogan"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
          >
            {t.hero.slogan}
          </motion.p>

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.75 }}
          >
            {t.hero.lead}
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
          >
            <a className="btn btn--ghost" href="#formations"><span>{t.hero.discover}</span></a>
            <PlatformLink>{t.hero.platform}</PlatformLink>
          </motion.div>
        </div>

        <motion.div className="orbit" style={{ y: orbitY }} aria-hidden="true">
          <motion.div
            className="orbit__core"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.35 }}
          >
            <div className="orbit__ring orbit__ring--a" />
            <div className="orbit__ring orbit__ring--b" />
            <img src={emblem} alt="" className="orbit__emblem" width="215" height="278" />
          </motion.div>
          {t.hero.pillars.map((label, i) => {
            const Icon = PILLAR_ICONS[i]
            return (
              <motion.div
                key={i}
                className={`orbit__chip orbit__chip--${i + 1}`}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.9 + i * 0.15 }}
              >
                <Icon size={18} />
                {label}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- Bandeau défilant ---------- */

function Marquee() {
  const { t } = useLang()
  const names = formations.map((f) => t.formations.items[f.id])
  const items = [...names, ...names]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((name, i) => (
          <span key={i} className="marquee__item">{name}</span>
        ))}
      </div>
    </div>
  )
}

/* ---------- À propos ---------- */

function About() {
  const { t } = useLang()
  return (
    <section className="section" id="apropos">
      <div className="wrap about">
        <div>
          <SectionTitle title={t.about.title} />
          <Reveal as="p" className="about__text" delay={0.1}>{t.about.text}</Reveal>

          <Reveal className="vision" delay={0.15}>
            <Eye className="vision__icon" size={28} aria-hidden="true" />
            <div>
              <h3>{t.about.visionTitle}</h3>
              <p>{t.about.vision}</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="objectives" delay={0.1}>
          <h3>{t.about.objectivesTitle}</h3>
          <ul>
            {t.about.objectives.map((o, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.2 + i * 0.12 }}
              >
                <span className="objectives__check"><Check size={16} strokeWidth={3} /></span>
                {o}
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Pôle numérique avec photo ---------- */

function Tech() {
  const { t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section className="section section--alt" id="numerique" ref={ref}>
      <div className="wrap tech">
        <Reveal className="tech__photo">
          <motion.img
            src={classroom}
            alt={t.tech.photoAlt}
            width="1280"
            height="722"
            loading="lazy"
            style={{ y: imgY }}
          />
        </Reveal>
        <div>
          <SectionTitle title={t.tech.title} intro={t.tech.intro} />
          <ul className="tech__list">
            {techDomains.map((d, i) => {
              const Icon = icons[d.icon] || BookOpen
              return (
                <motion.li
                  key={d.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.1 }}
                >
                  <span className="tech__icon"><Icon size={22} strokeWidth={1.7} /></span>
                  {t.tech.items[d.id]}
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- Formations ---------- */

function Formations() {
  const { t } = useLang()
  return (
    <section className="section" id="formations">
      <div className="wrap">
        <SectionTitle title={t.formations.title} intro={t.formations.intro} />
        <ul className="themes">
          {formations.map((f, i) => {
            const Icon = icons[f.icon] || BookOpen
            const name = t.formations.items[f.id]
            return (
              <motion.li
                key={f.id}
                className="theme"
                onMouseMove={glow}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, ease: EASE, delay: (i % 3) * 0.08 }}
              >
                <span className="theme__icon"><Icon size={28} strokeWidth={1.6} /></span>
                <h3>{name}</h3>
                <a href="#contact" className="theme__link" aria-label={`${t.formations.moreAria} : ${name}`}>
                  {t.formations.more} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Valeurs : citation et équation ---------- */

function Equation() {
  const { t } = useLang()
  const [hasOne, setHasOne] = useState(true)
  const values = ['1', '+0', '+0', '+0']

  return (
    <Reveal className="eq" delay={0.12}>
      <h3 className="eq__title">{t.values.eqTitle}</h3>
      <p className="eq__source">{t.values.eqSource}</p>

      <div className="eq__number" dir="ltr" aria-live="polite">
        <AnimatePresence initial={false}>
          {hasOne && (
            <motion.span
              key="one"
              className="eq__digit eq__digit--one"
              initial={{ opacity: 0, scale: 0.4, width: 0 }}
              animate={{ opacity: 1, scale: 1, width: 'auto' }}
              exit={{ opacity: 0, scale: 0.4, width: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              1
            </motion.span>
          )}
        </AnimatePresence>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="eq__digit"
            animate={{ opacity: hasOne ? 1 : 0.35 }}
            transition={{ duration: 0.4 }}
          >
            0
          </motion.span>
        ))}
      </div>

      <ul className="eq__items">
        {t.values.eqItems.map((label, i) => (
          <li key={i} className={i === 0 ? 'eq__item eq__item--one' : 'eq__item'} data-off={i === 0 && !hasOne}>
            <span>{label}</span>
            <span className="eq__val" dir="ltr">{values[i]}</span>
          </li>
        ))}
      </ul>

      <AnimatePresence mode="wait">
        <motion.p
          key={hasOne ? 'with' : 'without'}
          className="eq__msg"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {hasOne ? t.values.eqWith : t.values.eqWithout}
        </motion.p>
      </AnimatePresence>

      <button className="btn btn--ghost eq__btn" onClick={() => setHasOne(!hasOne)} aria-pressed={!hasOne}>
        {!hasOne && <RotateCcw size={16} aria-hidden="true" />}
        <span>{hasOne ? t.values.eqRemove : t.values.eqRestore}</span>
      </button>
    </Reveal>
  )
}

function Values() {
  const { t, lang } = useLang()
  return (
    <section className="section section--alt" id="valeurs">
      <div className="wrap">
        <SectionTitle title={t.values.title} intro={t.values.intro} />
        <div className="values">
          <Reveal as="figure" className="quote">
            <Quote className="quote__mark" size={40} aria-hidden="true" />
            <blockquote lang="ar" dir="rtl" className="quote__ar">{shawqiQuote}</blockquote>
            {lang !== 'ar' && t.values.quoteTranslation && (
              <p className="quote__tr">{t.values.quoteTranslation}</p>
            )}
            <figcaption className="quote__author">{t.values.quoteAuthor}</figcaption>
          </Reveal>
          <Equation />
        </div>
      </div>
    </section>
  )
}

/* ---------- Le chemin de la réussite ---------- */

function Path() {
  const { t } = useLang()
  const steps = t.path.steps
  return (
    <section className="section path-section" id="reussite">
      <div className="wrap">
        <SectionTitle kicker={t.path.kicker} title={t.path.title} />
        <ol className="path">
          {steps.map((s, i) => (
            <motion.li
              key={i}
              className={`path__step ${i === steps.length - 1 ? 'path__step--top' : ''}`}
              style={{ '--i': i }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.15 }}
            >
              {i === steps.length - 1 && (
                <motion.span
                  className="path__flag"
                  aria-hidden="true"
                  initial={{ scale: 0, rotate: -30 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 260, damping: 12, delay: 0.9 }}
                >
                  <Flag size={30} strokeWidth={1.8} />
                </motion.span>
              )}
              <span className="path__block">{s}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Atouts ---------- */

function Strengths() {
  const { t } = useLang()
  return (
    <section className="section section--alt" id="atouts">
      <div className="wrap">
        <SectionTitle title={t.strengths.title} />
        <ul className="strengths">
          {strengths.map((s, i) => {
            const Icon = icons[s.icon] || Check
            return (
              <motion.li
                key={s.id}
                className="strength"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: EASE, delay: i * 0.1 }}
              >
                <motion.span
                  className="strength__icon"
                  initial={{ rotate: -20, scale: 0.6 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.15 + i * 0.1 }}
                >
                  <Icon size={30} strokeWidth={1.6} />
                </motion.span>
                <h3>{t.strengths.items[s.id]}</h3>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Formats ---------- */

function Formats() {
  const { t } = useLang()
  return (
    <section className="section" id="formats">
      <div className="wrap">
        <SectionTitle title={t.formats.title} intro={t.formats.intro} />
        <div className="formats">
          <Reveal className="format" as="article">
            <Building2 className="format__icon" size={34} strokeWidth={1.5} aria-hidden="true" />
            <h3>{t.formats.centreTitle}</h3>
            <p>{t.formats.centreText}</p>
            <a className="btn btn--ghost" href="#contact"><span>{t.formats.centreCta}</span></a>
          </Reveal>
          <Reveal className="format format--online" as="article" delay={0.12}>
            <MonitorPlay className="format__icon" size={34} strokeWidth={1.5} aria-hidden="true" />
            <h3>{t.formats.onlineTitle}</h3>
            <p>{t.formats.onlineText}</p>
            <PlatformLink />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Contact ---------- */

function Contact() {
  const { t } = useLang()
  const f = t.contact.form
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    if (!centre.formEndpoint) {
      const body = `${f.name} : ${data.get('name')}\n${f.phone} : ${data.get('phone')}\n${f.formation} : ${data.get('formation')}\n\n${data.get('message')}`
      window.location.href = `mailto:${centre.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(centre.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('send failed')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section section--alt" id="contact">
      <div className="wrap contact">
        <div>
          <SectionTitle title={t.contact.title} intro={t.contact.intro} />
          <Reveal className="coords" delay={0.1}>
            {centre.phones.map((p) => (
              <a key={p} href={tel(p)} className="coord">
                <span className="coord__icon"><Phone size={20} /></span>
                <span><small>{t.contact.phone}</small><span dir="ltr">{p}</span></span>
              </a>
            ))}
            <a href={`mailto:${centre.email}`} className="coord">
              <span className="coord__icon"><Mail size={20} /></span>
              <span><small>{t.contact.email}</small>{centre.email}</span>
            </a>
            <a href={centre.mapsUrl} target="_blank" rel="noopener noreferrer" className="coord">
              <span className="coord__icon"><MapPin size={20} /></span>
              <span><small>{t.contact.address}</small><span dir="ltr">{centre.address}</span></span>
            </a>
          </Reveal>
          <Reveal delay={0.15}>
            <a className="btn btn--ghost maps-btn" href={centre.mapsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation size={17} aria-hidden="true" />
              <span>{t.contact.maps}</span>
            </a>
          </Reveal>
        </div>

        <Reveal className="form" delay={0.12}>
          <form onSubmit={handleSubmit} className="form__inner">
            <label>
              {f.name}
              <input name="name" required autoComplete="name" />
            </label>
            <div className="form__row">
              <label>
                {f.email}
                <input name="email" type="email" required autoComplete="email" dir="ltr" />
              </label>
              <label>
                {f.phone}
                <input name="phone" type="tel" autoComplete="tel" dir="ltr" />
              </label>
            </div>
            <label>
              {f.formation}
              <select name="formation" defaultValue="">
                <option value="" disabled>{f.choose}</option>
                {formations.map((fo) => <option key={fo.id}>{t.formations.items[fo.id]}</option>)}
                {techDomains.map((d) => <option key={d.id}>{t.tech.items[d.id]}</option>)}
                <option>{f.notSure}</option>
              </select>
            </label>
            <label>
              {f.message}
              <textarea name="message" rows="4" required />
            </label>
            <button className="btn btn--gold" type="submit" disabled={status === 'sending'}>
              <span>{status === 'sending' ? f.sending : f.send}</span>
            </button>
            {(status === 'sent' || status === 'error') && (
              <p className={`form__status form__status--${status}`} role="status">
                {status === 'sent' ? f.sent : f.error.replace('{email}', centre.email)}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Pied de page ---------- */

function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <img className="footer__logo" src={logo} alt={centre.name} width="543" height="296" />
          <p className="footer__tagline">{t.hero.title}</p>
          <p className="footer__slogan">{t.hero.slogan}</p>
        </div>

        <div>
          <h2 className="footer__h">{t.footer.contact}</h2>
          <ul className="footer__list">
            {centre.phones.map((p) => (
              <li key={p}><Phone size={16} aria-hidden="true" /><a href={tel(p)} dir="ltr">{p}</a></li>
            ))}
            <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${centre.email}`}>{centre.email}</a></li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <a href={centre.mapsUrl} target="_blank" rel="noopener noreferrer" dir="ltr">{centre.address}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer__h">{t.footer.links}</h2>
          <ul className="footer__list footer__list--plain">
            <li><a href="#apropos">{t.nav.about}</a></li>
            <li><a href="#formations">{t.nav.formations}</a></li>
            <li><a href="#numerique">{t.nav.tech}</a></li>
            <li><a href="#valeurs">{t.nav.values}</a></li>
            <li><PlatformLink className="footer__platform">{t.footer.platform}</PlatformLink></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__bottom">
        <p>© {new Date().getFullYear()} {centre.name}. {t.footer.rights}</p>
      </div>
    </footer>
  )
}

/* ---------- Application ---------- */

export default function App() {
  const [lang, setLangState] = useState(initialLang)
  const t = translations[lang]
  const dir = languages.find((l) => l.code === lang)?.dir || 'ltr'

  const setLang = (code) => {
    setLangState(code)
    try {
      localStorage.setItem('lang', code)
    } catch {
      /* stockage indisponible */
    }
  }

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = dir
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, dir, t])

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#apropos">{t.ui.skip}</a>
        <ScrollProgress />
        <TopBar />
        <Header />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Tech />
          <Formations />
          <Values />
          <Path />
          <Strengths />
          <Formats />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LangContext.Provider>
  )
}
