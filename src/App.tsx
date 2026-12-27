import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Mail,
  Maximize2,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import {
  certifications,
  experience,
  organization,
  profile,
  projects,
  skills,
  ui,
  type Category,
  type Lang,
  type Project,
} from './data/content'

const EASE = [0.22, 1, 0.36, 1] as const
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

function useLocalState<T extends string>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return (localStorage.getItem(key) as T) || initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, value)
    } catch {
      /* storage unavailable, state still works for the session */
    }
  }, [key, value])
  return [value, setValue] as const
}


/* Cream kitten mascot peeking over the portrait card. Its head leans
   and its pupils follow the visitor's cursor on desktop and their
   touch point on mobile; tapping it earns a small meow. */
function CatPeek() {
  const ref = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()
  const lookX = useMotionValue(0)
  const lookY = useMotionValue(0)
  const springX = useSpring(lookX, { stiffness: 180, damping: 18, mass: 0.4 })
  const springY = useSpring(lookY, { stiffness: 180, damping: 18, mass: 0.4 })
  const headX = useTransform(springX, (value) => value * 7)
  const headY = useTransform(springY, (value) => value * 4)
  const headRotate = useTransform(springX, (value) => value * 4)
  const pupilX = useTransform(springX, (value) => value * 5)
  const pupilY = useTransform(springY, (value) => value * 4)
  const [blinking, setBlinking] = useState(false)
  const [meowing, setMeowing] = useState(false)

  useEffect(() => {
    if (reduceMotion) return
    const onPointerMove = (event: PointerEvent) => {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      const distance = Math.max(Math.hypot(dx, dy), 1)
      const strength = Math.min(distance / 420, 1)
      lookX.set((dx / distance) * strength)
      lookY.set((dy / distance) * strength)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerMove)
    }
  }, [lookX, lookY, reduceMotion])

  useEffect(() => {
    if (reduceMotion) return
    let blinkTimer: number
    let openTimer: number
    const schedule = () => {
      blinkTimer = window.setTimeout(() => {
        setBlinking(true)
        openTimer = window.setTimeout(() => {
          setBlinking(false)
          schedule()
        }, 150)
      }, 2400 + Math.random() * 2400)
    }
    schedule()
    return () => {
      window.clearTimeout(blinkTimer)
      window.clearTimeout(openTimer)
    }
  }, [reduceMotion])

  useEffect(() => {
    if (!meowing) return
    const timer = window.setTimeout(() => setMeowing(false), 1400)
    return () => window.clearTimeout(timer)
  }, [meowing])

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label="Say hello to the kitten"
      onClick={() => setMeowing(true)}
      whileTap={reduceMotion ? undefined : { scale: 0.94, rotate: -2 }}
      className="absolute -top-[68px] right-0 z-20 w-[154px] cursor-pointer border-0 bg-transparent p-0 sm:-top-[86px] sm:-right-3 sm:w-[198px] lg:-top-[94px] lg:w-[218px]"
      style={{ filter: 'drop-shadow(0 14px 16px rgba(74, 48, 28, 0.24))' }}
    >
      <AnimatePresence>
        {meowing && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.9 }}
            className="mono absolute -left-3 top-5 z-10 rounded-full px-3 py-1 text-xs font-bold shadow-lg"
            style={{ background: 'var(--surface)', color: 'var(--ink)' }}
          >
            meow
          </motion.span>
        )}
      </AnimatePresence>
      <motion.span
        className="relative block"
        style={{ x: headX, y: headY, rotate: headRotate }}
        animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src="/cat-peek.webp"
          alt=""
          width={560}
          height={492}
          draggable={false}
          className="block h-auto w-full select-none"
        />
        {[
          'left-[20.5%] top-[48.6%]',
          'left-[48.5%] top-[47.8%]',
        ].map((position) => (
          <motion.span
            key={position}
            aria-hidden
            className={`absolute ${position} block h-[10%] w-[9%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2b1608]`}
            style={{ x: pupilX, y: pupilY, scaleY: blinking ? 0.08 : 1 }}
          >
            <span className="absolute left-[18%] top-[12%] block h-[28%] w-[28%] rounded-full bg-white/95" />
          </motion.span>
        ))}
      </motion.span>
    </motion.button>
  )
}

function ScreenshotLightbox({
  project,
  lang,
  index,
  setIndex,
}: {
  project: Project
  lang: Lang
  index: number | null
  setIndex: (index: number | null) => void
}) {
  const shots = project.screenshots ?? []
  const current = index === null ? null : shots[index]

  useEffect(() => {
    if (index === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIndex(null)
      if (event.key === 'ArrowRight') setIndex((index + 1) % shots.length)
      if (event.key === 'ArrowLeft') setIndex((index - 1 + shots.length) % shots.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, shots.length, setIndex])

  return (
    <AnimatePresence>
      {current && index !== null ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 overflow-hidden"
          style={{ background: 'rgba(10,14,16,0.72)', backdropFilter: 'blur(12px) saturate(140%)' }}
          onClick={() => setIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={current.alt[lang]}
        >
          <span className="field w-[320px] h-[320px] -left-24 -top-24" style={{ background: 'var(--field-a)', opacity: 0.5 }} aria-hidden />
          <span className="field w-[260px] h-[260px] -right-20 -bottom-20" style={{ background: 'var(--field-b)', opacity: 0.5 }} aria-hidden />
          <motion.figure
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="soft relative w-full max-w-5xl rounded-[28px] p-3 sm:p-4"
            style={{ boxShadow: '0 40px 100px rgba(0,0,0,0.45)' }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-2 pt-1 pb-3">
              <div className="min-w-0">
                <p className="font-bold tracking-tight truncate">{project.title}</p>
                <p className="mono text-[0.7rem] truncate" style={{ color: 'var(--muted)' }}>
                  {project.slug} · {lang === 'id' ? 'screenshot' : 'screenshots'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="chip-glass mono text-xs rounded-full px-3 py-1.5">
                  {index + 1} / {shots.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIndex(null)}
                  className="chip-glass w-10 h-10 rounded-full inline-flex items-center justify-center cursor-pointer"
                  aria-label={lang === 'id' ? 'Tutup' : 'Close'}
                >
                  <X size={18} aria-hidden />
                </button>
              </div>
            </div>
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt[lang]}
                  initial={{ opacity: 0, scale: 0.995 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="w-full max-h-[68vh] object-contain rounded-[20px]"
                  style={{ background: 'var(--bg-deep)', border: '1px solid var(--line)' }}
                />
              </AnimatePresence>
              {shots.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => setIndex((index - 1 + shots.length) % shots.length)}
                    className="glass absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full inline-flex items-center justify-center cursor-pointer"
                    style={{ background: 'color-mix(in srgb, var(--surface) 88%, transparent)' }}
                    aria-label={lang === 'id' ? 'Screenshot sebelumnya' : 'Previous screenshot'}
                  >
                    <ChevronLeft size={22} aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndex((index + 1) % shots.length)}
                    className="glass absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full inline-flex items-center justify-center cursor-pointer"
                    style={{ background: 'color-mix(in srgb, var(--surface) 88%, transparent)' }}
                    aria-label={lang === 'id' ? 'Screenshot berikutnya' : 'Next screenshot'}
                  >
                    <ChevronRight size={22} aria-hidden />
                  </button>
                </>
              ) : null}
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-2 pt-3 pb-1">
              <span className="text-sm font-semibold max-w-xl">{current.alt[lang]}</span>
              {shots.length > 1 ? (
                <div className="flex gap-2">
                  {shots.map((shot, i) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setIndex(i)}
                      className="cursor-pointer rounded-xl overflow-hidden"
                      style={{
                        border: i === index ? '2px solid var(--accent)' : '1px solid var(--line)',
                        opacity: i === index ? 1 : 0.65,
                      }}
                      aria-label={`${lang === 'id' ? 'Lihat screenshot' : 'View screenshot'} ${i + 1}`}
                      aria-pressed={i === index}
                    >
                      <img src={shot.src} alt="" loading="lazy" className="w-16 h-10 object-cover block" />
                    </button>
                  ))}
                </div>
              ) : null}
            </figcaption>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function ArchiveThumb({ project, lang }: { project: Project; lang: Lang }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const shots = project.screenshots ?? []
  if (shots.length === 0) return null
  const [main, overlay] = shots
  return (
    <div className="relative mb-9">
      <button
        type="button"
        onClick={() => setOpenIndex(0)}
        className="block w-full cursor-zoom-in"
        aria-label={`${lang === 'id' ? 'Perbesar screenshot' : 'Enlarge screenshot'}: ${main.alt[lang]}`}
      >
        <img
          src={main.src}
          alt={main.alt[lang]}
          loading="lazy"
          className="w-full rounded-2xl"
          style={{ border: '1px solid var(--line)' }}
        />
      </button>
      {overlay ? (
        <button
          type="button"
          onClick={() => setOpenIndex(1)}
          className="absolute right-2 -bottom-6 w-[58%] cursor-zoom-in"
          aria-label={`${lang === 'id' ? 'Perbesar screenshot' : 'Enlarge screenshot'}: ${overlay.alt[lang]}`}
        >
          <img
            src={overlay.src}
            alt={overlay.alt[lang]}
            loading="lazy"
            className="w-full rounded-xl"
            style={{ border: '1px solid var(--line)', boxShadow: '0 18px 36px rgba(16,24,32,0.25)' }}
          />
        </button>
      ) : null}
      <span
        className="glass mono text-[0.65rem] font-semibold absolute left-3 top-3 rounded-full px-2.5 py-1 inline-flex items-center gap-1 pointer-events-none"
        style={{ background: 'color-mix(in srgb, var(--surface) 85%, transparent)' }}
      >
        <Maximize2 size={11} aria-hidden />
        {lang === 'id' ? 'klik untuk perbesar' : 'click to enlarge'}
      </span>
      <ScreenshotLightbox project={project} lang={lang} index={openIndex} setIndex={setOpenIndex} />
    </div>
  )
}

function ProjectVisual({ project, lang }: { project: Project; lang: Lang }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const shots = project.screenshots ?? []

  if (shots.length > 0) {
    const [main, overlay] = shots
    return (
      <div className="relative pb-14 sm:pb-16">
        <button
          type="button"
          onClick={() => setOpenIndex(0)}
          className="block w-full cursor-zoom-in"
          aria-label={`${lang === 'id' ? 'Perbesar screenshot' : 'Enlarge screenshot'}: ${main.alt[lang]}`}
        >
          <img
            src={main.src}
            alt={main.alt[lang]}
            loading="lazy"
            className="w-full aspect-[16/10] object-cover rounded-[20px]"
            style={{ border: '1px solid var(--line)', boxShadow: 'var(--glass-shadow)' }}
          />
        </button>
        {overlay ? (
          <button
            type="button"
            onClick={() => setOpenIndex(1)}
            className="absolute right-3 sm:right-5 bottom-0 w-[56%] cursor-zoom-in"
            aria-label={`${lang === 'id' ? 'Perbesar screenshot' : 'Enlarge screenshot'}: ${overlay.alt[lang]}`}
          >
            <img
              src={overlay.src}
              alt={overlay.alt[lang]}
              loading="lazy"
              className="w-full rounded-2xl"
              style={{ border: '1px solid var(--line)', boxShadow: '0 24px 48px rgba(16,24,32,0.28)' }}
            />
          </button>
        ) : null}
        <span
          className="glass mono text-[0.7rem] font-semibold absolute left-4 top-4 rounded-full px-3 py-1.5 inline-flex items-center gap-1.5 pointer-events-none"
          style={{ background: 'color-mix(in srgb, var(--surface) 85%, transparent)' }}
        >
          <Maximize2 size={12} aria-hidden />
          {project.slug} · {lang === 'id' ? 'klik untuk perbesar' : 'click to enlarge'}
        </span>

        <ScreenshotLightbox project={project} lang={lang} index={openIndex} setIndex={setOpenIndex} />
      </div>
    )
  }
  const rows: Record<Project['visual'], string[]> = {
    log: [
      'nginx access.log · tail -f',
      'payload decoded ×3 · SQLi · critical',
      'payload decoded ×1 · XSS · high',
      'normal traffic · 4-class verdict',
    ],
    flow: ['division', 'SOP module', 'work instruction', 'approval'],
    warehouse: ['delivery order', 'picking form', 'print DO', 'stock on hand'],
    finance: ['income', 'expense', 'transfer', 'ai summary'],
    board: ['applied', 'screening', 'interview', 'offer'],
    map: ['1990', '2000', '2010', '2020', '2030 projection'],
    page: ['hero', 'about', 'main event', 'partnership'],
    data: ['overview', 'visualization', 'ai insights', 'export'],
  }
  return (
    <div
      className="relative overflow-hidden rounded-[20px] p-5 min-h-[220px] flex flex-col justify-between"
      style={{ background: 'var(--btn-bg)', color: 'var(--btn-ink)' }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="mono text-xs opacity-80">{project.slug}</span>
        <span
          className="inline-block w-2.5 h-2.5 rounded-full"
          style={{ background: 'var(--accent)' }}
        />
      </div>
      <div className="grid gap-2 mt-6">
        {rows[project.visual].map((row, i) => (
          <div
            key={row}
            className="mono text-[0.8rem] rounded-xl px-3 py-2.5 flex justify-between gap-3"
            style={{
              background: 'rgba(127,127,127,0.18)',
              marginLeft: `${i * 14}px`,
            }}
          >
            <span>{row}</span>
            <span className="opacity-60">{String(i + 1).padStart(2, '0')}</span>
          </div>
        ))}
      </div>
      <p className="mono text-xs mt-6 opacity-80">
        {project.metrics[0].value} · {project.metrics[0].label[lang]}
      </p>
    </div>
  )
}

function SectionHead({
  index,
  title,
  note,
}: {
  index: string
  title: string
  note?: string
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      className="mb-10 max-w-2xl"
    >
      <p className="eyebrow">{index}</p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">{title}</h2>
      {note ? (
        <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
          {note}
        </p>
      ) : null}
    </motion.div>
  )
}

export default function App() {
  const [lang, setLang] = useLocalState<Lang>('za-lang', 'en')
  const [theme, setTheme] = useLocalState<'light' | 'dark'>('za-theme', 'light')
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<'all' | Category>('all')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.lang = lang === 'id' ? 'id' : 'en'
  }, [theme, lang])

  const featuredOrder = ['timah-sop', 'timah-business-process', 'wms-alita', 'finflow']
  const featured = projects
    .filter((p) => p.featured)
    .sort((a, b) => featuredOrder.indexOf(a.slug) - featuredOrder.indexOf(b.slug))
  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const navItems = [
    { href: '#projects', label: ui.nav.projects[lang] },
    { href: '#experience', label: ui.nav.experience[lang] },
    { href: '#skills', label: ui.nav.skills[lang] },
    { href: '#contact', label: ui.nav.contact[lang] },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        {ui.nav.skip[lang]}
      </a>

      <header className="fixed top-3 inset-x-3 sm:top-5 sm:inset-x-6 z-50">
        <nav
          className="glass glass-nav max-w-6xl mx-auto rounded-full pl-5 pr-2 py-2 flex items-center gap-2"
          aria-label="Main"
        >
          <a href="#top" className="font-bold tracking-tight text-lg mr-auto" aria-label="Zhillan Azmi, home">
            ZA<span style={{ color: 'var(--accent)' }}>.</span>
          </a>
          <div className="hidden md:flex items-center">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="icon-btn chip-glass mono text-xs font-semibold"
            aria-label={ui.nav.language[lang]}
            onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
          >
            {lang === 'en' ? 'ID' : 'EN'}
          </button>
          <button
            type="button"
            className="icon-btn chip-glass"
            aria-label={ui.nav.theme[lang]}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? <Moon size={18} aria-hidden /> : <Sun size={18} aria-hidden />}
          </button>
          <a
            href={profile.cv}
            download
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 min-h-[44px] font-bold text-sm"
            style={{ background: 'var(--btn-bg)', color: 'var(--btn-ink)' }}
          >
            <Download size={16} aria-hidden />
            {ui.nav.cv[lang]}
          </a>
          <button
            type="button"
            className="chip-glass grid place-items-center w-11 h-11 rounded-full flex-none md:hidden"
            aria-label={menuOpen ? ui.nav.close[lang] : ui.nav.menu[lang]}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={19} aria-hidden /> : <Menu size={19} aria-hidden />}
          </button>
        </nav>
        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="soft md:hidden max-w-6xl mx-auto mt-2 rounded-[24px] p-3 grid"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-link text-base py-3"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a href={profile.cv} download className="nav-link text-base py-3">
                {ui.hero.secondary[lang]}
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden grid-texture">
          <span className="field w-[220px] h-[220px] sm:w-[270px] sm:h-[270px] -right-20 sm:-right-16 top-28" style={{ background: 'var(--field-a)', opacity: 0.9 }} />
          <span className="field w-[190px] h-[190px] -left-20 bottom-10" style={{ background: 'var(--field-b)' }} />
          <span className="field w-[110px] h-[110px] left-[46%] top-32 hidden lg:block" style={{ background: 'var(--field-c)', opacity: 0.35 }} />
          <span className="watermark text-[11rem] right-2 top-28 hidden md:block">ZA</span>

          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-32 sm:pt-40 pb-16">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
              <div className="grid gap-4">
              <motion.div
                variants={stagger}
                initial="hidden"
                animate="show"
                className="glass hero-float-a rounded-[28px] p-7 sm:p-10 text-center md:text-left"
              >
                <motion.p variants={fadeUp} className="eyebrow">
                  {ui.hero.eyebrow[lang]}
                </motion.p>
                <motion.h1
                  variants={fadeUp}
                  className="text-5xl sm:text-6xl font-bold tracking-tight leading-[1.02] mt-3"
                >
                  Zhillan Azmi
                </motion.h1>
                <motion.p variants={fadeUp} className="text-xl sm:text-2xl font-semibold mt-4 leading-snug">
                  {ui.hero.role[lang]}
                </motion.p>
                <motion.p
                  variants={fadeUp}
                  className="mt-4 text-base leading-relaxed font-medium"
                  style={{ color: 'var(--ink-soft)' }}
                >
                  {ui.hero.summary[lang]}
                </motion.p>
                <motion.div variants={fadeUp} className="flex flex-wrap justify-center md:justify-start gap-3 mt-7">
                  <a href="#projects" className="btn-primary">
                    {ui.hero.primary[lang]}
                    <ArrowDown size={17} aria-hidden />
                  </a>
                  <a href={profile.cv} download className="btn-glass chip-glass">
                    <Download size={17} aria-hidden />
                    {ui.hero.secondary[lang]}
                  </a>
                </motion.div>
                <motion.p variants={fadeUp} className="mono text-xs mt-7" style={{ color: 'var(--muted)' }}>
                  {ui.hero.seeking[lang]}
                </motion.p>
              </motion.div>
                <div className="glass rounded-[28px] p-6 text-center md:text-left">
                  <p className="eyebrow">{ui.hero.snapshot[lang]}</p>
                  <div className="grid gap-3 mt-4">
                    {[
                      ['WebLog-IDS', '38,321 labeled records'],
                      ['PT Timah Industri', '5 divisions · 10 modules'],
                      ['PT Alita Praya Mitra', 'WMS 2.0 · delivery orders'],
                      ['FinFlow', '9 pages · PWA · AI assistant'],
                    ].map(([name, fact]) => (
                      <div
                        key={name}
                        className="soft rounded-2xl px-4 py-3.5 flex flex-col items-center gap-1 text-center md:flex-row md:items-baseline md:justify-between md:gap-3 md:text-left"
                      >
                        <span className="font-bold text-sm">{name}</span>
                        <span className="mono text-xs text-center md:text-right" style={{ color: 'var(--muted)' }}>
                          {fact}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
                className="grid gap-4"
              >
                <div className="hero-float-b relative">
                <CatPeek />
                <figure
                  className="relative overflow-hidden rounded-[28px]"
                  style={{ border: '1px solid var(--glass-border)', boxShadow: 'var(--glass-shadow)' }}
                >
                  <img
                    src="/zhillan-azmi.jpg"
                    alt="Zhillan Azmi"
                    className="w-full h-[520px] sm:h-[660px] lg:h-[800px] object-cover"
                    style={{ objectPosition: 'center 16%' }}
                    loading="eager"
                  />
                  <figcaption
                    className="glass absolute left-1/2 -translate-x-1/2 whitespace-nowrap md:left-4 md:translate-x-0 bottom-4 rounded-full px-4 py-2 text-sm font-bold"
                    style={{ background: 'color-mix(in srgb, var(--surface) 85%, transparent)' }}
                  >
                    Zhillan Azmi
                    <span className="mono text-xs font-semibold ml-2" style={{ color: 'var(--muted)' }}>
                      Bandung, Indonesia
                    </span>
                  </figcaption>
                </figure>
                </div>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <a href={profile.github} target="_blank" rel="noreferrer" className="glass rounded-full px-5 min-h-[48px] inline-flex items-center gap-2 font-bold text-sm">
                    <GitBranch size={17} aria-hidden /> GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="glass rounded-full px-5 min-h-[48px] inline-flex items-center gap-2 font-bold text-sm">
                    <BriefcaseBusiness size={17} aria-hidden /> LinkedIn
                  </a>
                  <a href={`mailto:${profile.email}`} className="glass rounded-full px-5 min-h-[48px] inline-flex items-center gap-2 font-bold text-sm">
                    <Mail size={17} aria-hidden /> Email
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Proof bento */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="mt-10"
            >
              <motion.h2 variants={fadeUp} className="eyebrow mb-4 text-center md:text-left">
                {ui.proof.title[lang]}
              </motion.h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {ui.proof.items.map((item, i) => (
                  <motion.div
                    key={item.value}
                    variants={fadeUp}
                    className={`glass rounded-[24px] p-6 text-center md:text-left ${i === 0 ? 'col-span-2' : ''} ${i >= 3 ? 'lg:col-span-2' : ''}`}
                  >
                    <p className={`${i === 0 ? 'text-5xl' : 'text-3xl'} font-bold tracking-tight`}>
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed font-medium" style={{ color: 'var(--ink-soft)' }}>
                      {item.label[lang]}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Selected case studies */}
        <section id="projects" className="relative max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24 scroll-mt-28">
          <SectionHead index="01" title={ui.sections.selected[lang]} note={ui.sections.selectedNote[lang]} />
          <div className="grid gap-14">
            {featured.map((project, i) => (
              <motion.article
                key={project.slug}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
                className="grid lg:grid-cols-2 gap-7 items-center"
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <ProjectVisual project={project} lang={lang} />
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <p className="eyebrow">
                    {String(i + 1).padStart(2, '0')} · {project.context[lang]}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mt-2">{project.title}</h3>
                  <p className="mono text-xs mt-2" style={{ color: 'var(--muted)' }}>
                    {ui.sections.role[lang]}: {project.role[lang]}
                  </p>
                  <p className="mt-4 leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                    {project.summary[lang]}
                  </p>
                  <ul className="mt-4 grid gap-2.5">
                    {project.highlights[lang].map((point) => (
                      <li key={point} className="flex gap-2.5 leading-relaxed text-[0.95rem]">
                        <Check size={17} className="flex-none mt-1" style={{ color: 'var(--accent)' }} aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="grid grid-cols-3 gap-3 mt-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.value} className="soft rounded-2xl px-4 py-3">
                        <p className="font-bold text-lg leading-tight">{metric.value}</p>
                        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                          {metric.label[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-5 mt-6">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-sm min-h-[44px]"
                        style={{ color: 'var(--accent)' }}
                      >
                        {link.label}
                        <ArrowUpRight size={16} aria-hidden />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Archive grid */}
        <section className="relative overflow-hidden" style={{ background: 'var(--bg-deep)' }}>
          <span className="field w-[240px] h-[240px] -right-20 top-12" style={{ background: 'var(--field-a)', opacity: 0.75 }} />
          <span className="field w-[180px] h-[180px] -left-16 bottom-8" style={{ background: 'var(--field-b)', opacity: 0.8 }} />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <SectionHead index="02" title={ui.sections.archive[lang]} note={ui.sections.archiveNote[lang]} />
            <div className="flex flex-wrap gap-2.5 mb-9" role="group" aria-label="Project filter">
              {ui.filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                  className="filter-btn chip-glass"
                >
                  {item.label[lang]}
                </button>
              ))}
            </div>

            {visible.length === 0 ? (
              <p className="glass rounded-[24px] p-8 font-medium">{ui.sections.empty[lang]}</p>
            ) : (
              <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {visible.map((project) => (
                    <motion.article
                      layout
                      key={project.slug}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="soft rounded-[24px] p-6 flex flex-col"
                    >
                      <ArchiveThumb project={project} lang={lang} />
                      <p className="eyebrow">{project.context[lang]}</p>
                      <h3 className="text-lg font-bold tracking-tight mt-2 leading-snug">{project.title}</h3>
                      <p className="mono text-xs mt-1.5" style={{ color: 'var(--muted)' }}>
                        {project.role[lang]}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed flex-1" style={{ color: 'var(--ink-soft)' }}>
                        {project.summary[lang]}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed">
                        <strong>{project.metrics[0].value}</strong>{' '}
                        <span style={{ color: 'var(--muted)' }}>{project.metrics[0].label[lang]}</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span key={tech} className="stack-chip">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-4 mt-5">
                        {project.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-sm min-h-[44px]"
                            style={{ color: 'var(--accent)' }}
                          >
                            {link.label}
                            <ArrowUpRight size={15} aria-hidden />
                          </a>
                        ))}
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24 scroll-mt-28">
          <SectionHead index="03" title={ui.sections.experience[lang]} />
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12">
            <motion.ol
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid gap-9"
            >
              {experience.map((job) => (
                <motion.li key={job.company} variants={fadeUp} className="grid sm:grid-cols-[150px_1fr] gap-3 sm:gap-7">
                  <p className="mono text-xs pt-1.5" style={{ color: 'var(--muted)' }}>
                    {job.period}
                  </p>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{job.company}</h3>
                    <p className="font-semibold mt-0.5" style={{ color: 'var(--accent)' }}>
                      {job.role[lang]} · {job.place}
                    </p>
                    <ul className="mt-3 grid gap-2">
                      {job.points[lang].map((point) => (
                        <li key={point} className="leading-relaxed text-[0.95rem]" style={{ color: 'var(--ink-soft)' }}>
                          {point}
                        </li>
                      ))}
                    </ul>
                    {'photo' in job && job.photo ? (
                      <figure className="relative mt-6 max-w-xl">
                        <img
                          src={job.photo.src}
                          alt={job.photo.alt[lang]}
                          loading="lazy"
                          className="w-full aspect-[16/10] object-cover rounded-[20px]"
                          style={{ border: '1px solid var(--line)', boxShadow: 'var(--glass-shadow)', objectPosition: 'center 58%' }}
                        />
                        <figcaption
                          className="glass mono text-[0.7rem] font-semibold absolute left-3 bottom-3 rounded-full px-3 py-1.5"
                          style={{ background: 'color-mix(in srgb, var(--surface) 88%, transparent)' }}
                        >
                          {job.photo.caption[lang]}
                        </figcaption>
                      </figure>
                    ) : null}
                  </div>
                </motion.li>
              ))}
            </motion.ol>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
            >
              <motion.h3 variants={fadeUp} className="eyebrow mb-5">
                {ui.sections.organization[lang]}
              </motion.h3>
              <div className="grid gap-5">
                {organization.map((org) => (
                  <motion.article key={org.name} variants={fadeUp} className="soft rounded-[24px] p-6">
                    <p className="mono text-xs" style={{ color: 'var(--muted)' }}>
                      {org.period}
                    </p>
                    <h4 className="font-bold text-lg tracking-tight mt-2">{org.name}</h4>
                    <p className="font-semibold text-sm mt-0.5" style={{ color: 'var(--accent)' }}>
                      {org.role[lang]}
                    </p>
                    <ul className="mt-3 grid gap-2">
                      {org.points[lang].map((point) => (
                        <li key={point} className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills, education, certifications */}
        <section id="skills" className="relative overflow-hidden grid-texture scroll-mt-28">
          <span className="field w-[220px] h-[220px] -left-20 top-14" style={{ background: 'var(--field-a)', opacity: 0.7 }} />
          <span className="field w-[170px] h-[170px] -right-14 bottom-8" style={{ background: 'var(--field-b)', opacity: 0.8 }} />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <SectionHead index="04" title={ui.sections.skills[lang]} />
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {skills.map((group) => (
                <motion.article key={group.title.en} variants={fadeUp} className="glass rounded-[24px] p-6">
                  <h3 className="font-bold tracking-tight">{group.title[lang]}</h3>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {group.items.map((item) => (
                      <span key={item} className="stack-chip" style={{ background: 'var(--chip)' }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-5 mt-12">
              <motion.article
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                className="soft rounded-[24px] p-7"
              >
                <p className="eyebrow">{ui.sections.education[lang]}</p>
                <h3 className="text-xl font-bold tracking-tight mt-3">Institut Teknologi Nasional Bandung</h3>
                <p className="mt-2 leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                  {lang === 'en'
                    ? 'B.Sc. Informatics, 2022 to 2026. GPA 3.64/4.00, cum laude, 146 credits.'
                    : 'S1 Informatika, 2022 sampai 2026. IPK 3,64/4,00, cum laude, 146 SKS.'}
                </p>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {lang === 'en'
                    ? 'Thesis: intrusion detection from Nginx access logs for XSS and SQL Injection, 99.29% recall across 38,321 labeled records.'
                    : 'Skripsi: deteksi intrusi dari log akses Nginx untuk XSS dan SQL Injection, recall 99,29% dari 38.321 record berlabel.'}
                </p>
              </motion.article>

              <motion.article
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                className="soft rounded-[24px] p-7"
              >
                <p className="eyebrow">{ui.sections.certifications[lang]}</p>
                <ul className="mt-4 grid gap-3">
                  {certifications.map((cert) => (
                    <li key={cert.name} className="flex items-baseline justify-between gap-4">
                      <span className="font-semibold text-sm leading-snug">{cert.name}</span>
                      <span className="mono text-xs flex-none" style={{ color: 'var(--muted)' }}>
                        {cert.issuer}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative overflow-hidden scroll-mt-28">
          <span className="field w-[250px] h-[250px] -right-20 -top-8" style={{ background: 'var(--field-b)' }} />
          <span className="field w-[190px] h-[190px] -left-16 bottom-6" style={{ background: 'var(--field-a)' }} />
          <span className="watermark text-[10rem] left-4 bottom-2 hidden md:block">ZA</span>
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="glass rounded-[32px] p-8 sm:p-12 max-w-3xl"
            >
              <p className="eyebrow">05 · {ui.nav.contact[lang]}</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3 leading-tight">
                {ui.sections.contactTitle[lang]}
              </h2>
              <p className="mt-4 leading-relaxed font-medium" style={{ color: 'var(--ink-soft)' }}>
                {ui.sections.contactBody[lang]}
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <a href={`mailto:${profile.email}`} className="btn-primary">
                  <Mail size={17} aria-hidden />
                  {profile.email}
                </a>
                <button type="button" onClick={copyEmail} className="btn-glass chip-glass">
                  {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
                  {copied ? ui.sections.copied[lang] : ui.sections.copyEmail[lang]}
                </button>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="btn-glass chip-glass">
                  <MessageCircle size={17} aria-hidden /> WhatsApp
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn-glass chip-glass">
                  <GitBranch size={17} aria-hidden /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-glass chip-glass">
                  <BriefcaseBusiness size={17} aria-hidden /> LinkedIn
                </a>
                <a href={profile.cv} download className="btn-glass chip-glass">
                  <Download size={17} aria-hidden /> {ui.hero.secondary[lang]}
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t" style={{ borderColor: 'var(--line)' }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-wrap items-center gap-3 justify-between">
          <p className="font-bold">
            ZA<span style={{ color: 'var(--accent)' }}>.</span>{' '}
            <span className="font-medium" style={{ color: 'var(--muted)' }}>
              Zhillan Azmi, Bandung
            </span>
          </p>
          <p className="mono text-xs" style={{ color: 'var(--muted)' }}>
            React · TypeScript · Tailwind CSS · Framer Motion
          </p>
        </div>
      </footer>
    </MotionConfig>
  )
}
