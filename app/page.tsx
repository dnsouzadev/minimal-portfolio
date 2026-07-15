"use client"

import {
  education,
  experiences,
  languages,
  navLinks,
  profile,
  projects,
  skillGroups,
} from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import {
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
}

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

function SectionReveal({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      variants={stagger}
    >
      {children}
    </motion.section>
  )
}

export default function Portfolio() {
  const [isDark, setIsDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [typedRole, setTypedRole] = useState("")
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const full = profile.role
    let i = 0
    setTypedRole("")
    const id = window.setInterval(() => {
      i += 1
      setTypedRole(full.slice(0, i))
      if (i >= full.length) window.clearInterval(id)
    }, 42)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      {/* Scroll progress */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-primary"
        style={{ scaleX: progress }}
      />

      {/* Atmospheric background */}
      <div className="pointer-events-none fixed inset-0 -z-10 hero-mesh" />
      <div className="pointer-events-none fixed inset-0 -z-10 hero-grid animate-grid-drift opacity-70" />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed -right-24 top-24 -z-10 h-72 w-72 rounded-full border border-primary/20 md:h-96 md:w-96"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed -left-16 bottom-32 -z-10 h-56 w-56 rounded-full border border-dashed border-primary/15 md:h-80 md:w-80"
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between">
          <a
            href="#"
            className="font-mono text-sm font-bold tracking-tight text-foreground transition-colors hover:text-primary"
          >
            {profile.brand}
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDark(!isDark)}
              className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Alternar tema"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[70] bg-background/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-mono text-sm font-bold">{profile.brand}</span>
              <button
                onClick={() => setMenuOpen(false)}
                className="rounded-md p-2 hover:bg-muted"
                aria-label="Fechar menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 px-5 pt-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border/50 py-4 text-2xl font-semibold"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero — brand first, one composition */}
        <section className="relative min-h-[calc(100svh-4rem)]">
          <div className="container mx-auto flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16 md:py-20">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-4xl"
            >
              <motion.p
                variants={fadeUp}
                className="mb-5 font-mono text-sm font-bold tracking-[0.18em] text-primary md:text-base"
              >
                {profile.brand}
              </motion.p>

              <motion.h1
                variants={fadeUp}
                custom={1}
                className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl lg:text-8xl"
              >
                {profile.name}
              </motion.h1>

              <motion.p
                variants={fadeUp}
                custom={2}
                className="mt-5 font-mono text-base text-muted-foreground sm:text-lg md:text-xl"
              >
                <span className="text-foreground">{typedRole}</span>
                <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-primary align-middle sm:h-6" />
              </motion.p>

              <motion.p
                variants={fadeUp}
                custom={3}
                className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                Full stack com Java, PHP, Python e JavaScript. Código limpo, APIs
                robustas e impacto no negócio — {profile.availability.toLowerCase()}.
              </motion.p>

              <motion.div
                variants={fadeUp}
                custom={4}
                className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground sm:text-sm"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {profile.location}
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-border sm:inline-block" />
                <span className="text-primary">{profile.availability}</span>
              </motion.div>

              <motion.div
                variants={fadeUp}
                custom={5}
                className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Vamos conversar
                  <Mail className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-muted/50"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                scroll
              </span>
              <motion.div
                className="h-8 w-px bg-gradient-to-b from-primary to-transparent"
                animate={{ scaleY: [1, 0.4, 1], opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            </motion.div>
          </div>
        </section>

        {/* About */}
        <SectionReveal id="about" className="container mx-auto py-20 md:py-28">
          <motion.p variants={fadeUp} className="section-label mb-3">
            Sobre
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-8 max-w-2xl text-3xl font-bold tracking-tight md:text-5xl"
          >
            Do banco de dados ao frontend
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            {profile.summary}
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-3xl text-base text-muted-foreground md:text-lg"
          >
            {profile.openTo}
          </motion.p>
        </SectionReveal>

        {/* Skills */}
        <SectionReveal id="skills" className="container mx-auto py-20 md:py-28">
          <motion.p variants={fadeUp} className="section-label mb-3">
            Habilidades
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-12 text-3xl font-bold tracking-tight md:text-5xl"
          >
            Stack e práticas
          </motion.h2>

          <div className="grid gap-10 md:grid-cols-2">
            {skillGroups.map((group, gi) => (
              <motion.div key={group.label} variants={fadeUp} custom={gi}>
                <h3 className="mb-4 font-mono text-sm text-muted-foreground">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, ii) => (
                    <motion.span
                      key={item}
                      className="skill-chip"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: gi * 0.05 + ii * 0.03 }}
                      whileHover={{ y: -3 }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-6">
            {languages.map((lang) => (
              <div key={lang.name} className="font-mono text-sm">
                <span className="text-foreground">{lang.name}</span>
                <span className="mx-2 text-border">·</span>
                <span className="text-muted-foreground">{lang.level}</span>
              </div>
            ))}
          </motion.div>
        </SectionReveal>

        {/* Experience */}
        <SectionReveal
          id="experience"
          className="container mx-auto py-20 md:py-28"
        >
          <motion.p variants={fadeUp} className="section-label mb-3">
            Experiência
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-12 text-3xl font-bold tracking-tight md:text-5xl"
          >
            Trajetória profissional
          </motion.h2>

          <div className="relative space-y-0 pl-6 md:pl-8">
            <div className="timeline-line absolute bottom-2 left-[7px] top-2 w-px md:left-[11px]" />
            {experiences.map((exp, i) => (
              <motion.article
                key={`${exp.title}-${exp.period}`}
                variants={fadeUp}
                custom={i}
                className="relative pb-12 last:pb-0"
              >
                <span className="absolute -left-6 top-1.5 flex h-3.5 w-3.5 items-center justify-center md:-left-8 md:h-4 md:w-4">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-primary/30" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-primary md:h-3 md:w-3" />
                </span>
                <p className="mb-1 font-mono text-xs text-primary md:text-sm">
                  {exp.period}
                </p>
                <h3 className="text-xl font-bold md:text-2xl">{exp.title}</h3>
                <p className="mt-1 text-muted-foreground">
                  {exp.company} · {exp.location}
                </p>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
              </motion.article>
            ))}
          </div>
        </SectionReveal>

        {/* Education */}
        <SectionReveal id="education" className="container mx-auto py-20 md:py-28">
          <motion.p variants={fadeUp} className="section-label mb-3">
            Formação
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-10 text-3xl font-bold tracking-tight md:text-5xl"
          >
            Educação
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-4 border-l-2 border-primary/40 pl-6 md:flex-row md:items-start md:justify-between md:gap-8"
          >
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-primary">
                <GraduationCap className="h-5 w-5" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  {education.status}
                </span>
              </div>
              <h3 className="text-xl font-bold md:text-2xl">{education.degree}</h3>
              <p className="mt-2 text-muted-foreground">{education.school}</p>
              <p className="mt-1 font-mono text-sm text-muted-foreground">
                {education.location}
              </p>
            </div>
            <p className="shrink-0 font-mono text-sm text-primary">
              {education.period}
            </p>
          </motion.div>
        </SectionReveal>

        {/* Projects */}
        <SectionReveal id="projects" className="container mx-auto py-20 md:py-28">
          <motion.p variants={fadeUp} className="section-label mb-3">
            Projetos
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-12 text-3xl font-bold tracking-tight md:text-5xl"
          >
            O que construí
          </motion.h2>

          <div className="divide-y divide-border/60">
            {projects.map((project, i) => (
              <motion.article
                key={project.title}
                variants={fadeUp}
                custom={i}
                className="group py-8 first:pt-0 last:pb-0 md:py-10"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-10">
                  <div className="max-w-2xl">
                    <h3 className="text-2xl font-bold transition-colors group-hover:text-primary md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs text-muted-foreground"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-sm text-foreground transition-colors hover:text-primary"
                      >
                        <Github className="h-4 w-4" />
                        Código
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-sm text-foreground transition-colors hover:text-primary"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </SectionReveal>

        {/* Contact */}
        <SectionReveal id="contact" className="container mx-auto py-20 md:py-28">
          <motion.p variants={fadeUp} className="section-label mb-3">
            Contato
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-4 max-w-2xl text-3xl font-bold tracking-tight md:text-5xl"
          >
            Vamos construir algo juntos?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mb-10 max-w-xl text-muted-foreground md:text-lg"
          >
            Aberto a oportunidades em backend ou full stack. Me chama no LinkedIn
            ou por e-mail.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-4 sm:flex-row sm:flex-wrap"
          >
            <a
              href={`mailto:${profile.email}`}
              className={cn(
                "inline-flex items-center gap-3 rounded-md border border-border px-5 py-3",
                "transition-all hover:border-primary/50 hover:bg-primary/5"
              )}
            >
              <Mail className="h-4 w-4 text-primary" />
              <span className="font-mono text-sm">{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className={cn(
                "inline-flex items-center gap-3 rounded-md border border-border px-5 py-3",
                "transition-all hover:border-primary/50 hover:bg-primary/5"
              )}
            >
              <Phone className="h-4 w-4 text-primary" />
              <span className="font-mono text-sm">{profile.phone}</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-3 rounded-md border border-border px-5 py-3",
                "transition-all hover:border-primary/50 hover:bg-primary/5"
              )}
            >
              <Linkedin className="h-4 w-4 text-primary" />
              <span className="font-mono text-sm">LinkedIn</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-3 rounded-md border border-border px-5 py-3",
                "transition-all hover:border-primary/50 hover:bg-primary/5"
              )}
            >
              <Github className="h-4 w-4 text-primary" />
              <span className="font-mono text-sm">GitHub</span>
            </a>
          </motion.div>
        </SectionReveal>
      </main>

      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} {profile.brand}
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            {profile.name} · {profile.location}
          </p>
        </div>
      </footer>
    </div>
  )
}
