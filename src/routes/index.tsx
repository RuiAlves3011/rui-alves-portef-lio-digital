import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Download, Linkedin, Mail, MapPin, PlayCircle, UserRound } from "lucide-react";
import type { ReactNode } from "react";

import {
  bio,
  education,
  experience,
  interests,
  interestsArePlaceholder,
  languages,
  links,
  profile,
  projects,
  softSkills,
  technicalSkills,
} from "@/content/portfolio";

const description =
  "Portefólio digital de Rui Alves, estudante do CTeSP em Redes e Sistemas Informáticos na ESTGA, Universidade de Aveiro: formação, experiência, competências e projetos.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rui Alves — Portefólio digital" },
      { name: "description", content: description },
      { property: "og:title", content: "Rui Alves — Portefólio digital" },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#sobre", label: "Sobre" },
  { href: "#percurso", label: "Percurso" },
  { href: "#competencias", label: "Competências" },
  { href: "#projetos", label: "Projetos" },
  { href: "#interesses", label: "Interesses" },
  { href: "#pitch", label: "Pitch" },
  { href: "#contacto", label: "Contacto" },
];

function Todo({ children = "Por preencher" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-foreground/40 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
      {children}
    </span>
  );
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-16 sm:py-20">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 sm:px-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12">
        <header>
          <p className="font-mono text-xs text-accent-foreground">{index}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function TimelineItem({
  title,
  place,
  period,
  children,
}: {
  title: string;
  place: string;
  period: string;
  children: ReactNode;
}) {
  return (
    <li className="relative border-l border-border pb-8 pl-6 last:pb-0">
      <span className="absolute -left-[5px] top-1.5 size-[9px] rounded-full bg-signal ring-4 ring-background" />
      <p className="font-mono text-xs text-muted-foreground">{period}</p>
      <h4 className="mt-1 text-lg font-semibold leading-snug">{title}</h4>
      <p className="text-sm text-muted-foreground">{place}</p>
      <div className="mt-3 text-[15px] leading-relaxed">{children}</div>
    </li>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-ink-foreground/10 bg-ink/95 text-ink-foreground backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#topo" className="text-sm font-semibold tracking-tight">
            {profile.name}
          </a>
          <nav aria-label="Secções" className="hidden gap-6 text-sm text-ink-muted md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-ink-foreground">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={links.cv}
            download={links.cvFilename}
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-signal px-3 py-1.5 text-sm font-medium text-signal-foreground transition-opacity hover:opacity-90"
          >
            <Download className="size-4" aria-hidden />
            CV
          </a>
        </div>
      </header>

      <main>
        {/* Topo */}
        <section id="topo" className="bg-ink text-ink-foreground ink-grid">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[minmax(0,1fr)_280px] md:gap-14">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal">
                Portefólio digital
              </p>
              <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
              <p className="mt-4 text-xl text-ink-foreground/90">{profile.role}</p>
              <p className="mt-1 text-ink-muted">{profile.school}</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{profile.tagline}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={links.cv}
                  download={links.cvFilename}
                  className="inline-flex items-center gap-2 rounded-md bg-signal px-4 py-2.5 text-sm font-semibold text-signal-foreground transition-opacity hover:opacity-90"
                >
                  <Download className="size-4" aria-hidden />
                  Descarregar CV (PDF)
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-ink-foreground/25 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-ink-foreground/10"
                >
                  <Linkedin className="size-4" aria-hidden />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-ink-foreground/25 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-ink-foreground/10"
                >
                  <Mail className="size-4" aria-hidden />
                  Email
                </a>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-ink-muted">
                <MapPin className="size-4" aria-hidden />
                {profile.location}
              </p>
            </div>

            <div className="mx-auto w-full max-w-[280px]">
              {links.photo ? (
                <img
                  src={links.photo}
                  alt={`Fotografia de ${profile.name}`}
                  width={560}
                  height={700}
                  fetchPriority="high"
                  className="aspect-[4/5] w-full rounded-xl object-cover ring-1 ring-ink-foreground/15"
                />
              ) : (
                <div
                  data-testid="photo-placeholder"
                  className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-ink-foreground/30 bg-ink-foreground/5 p-6 text-center"
                >
                  <UserRound className="size-14 text-ink-muted" aria-hidden />
                  <p className="font-mono text-xs uppercase tracking-wider text-signal">Por preencher</p>
                  <p className="text-sm text-ink-muted">Fotografia profissional</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <Section id="sobre" index="01" title="Sobre mim">
          <div className="space-y-4 text-lg leading-relaxed">
            {bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="percurso" index="02" title="Percurso">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Formação académica
          </h3>
          <ol className="mt-5">
            {education.map((item) => (
              <TimelineItem key={item.title} title={item.title} place={item.place} period={item.period}>
                <p className="text-muted-foreground">{item.detail}</p>
              </TimelineItem>
            ))}
          </ol>

          <h3 className="mt-12 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Experiência
          </h3>
          <ol className="mt-5">
            {experience.map((item) => (
              <TimelineItem key={item.title} title={item.title} place={item.place} period={item.period}>
                <ul className="list-disc space-y-1.5 pl-5 marker:text-signal">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </TimelineItem>
            ))}
          </ol>
        </Section>

        <Section id="competencias" index="03" title="Competências">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Técnicas</h3>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            {technicalSkills.map((group) => (
              <div key={group.group} className="rounded-lg border border-border bg-card p-5">
                <dt className="font-semibold">{group.group}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-accent px-2.5 py-1 font-mono text-xs text-accent-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-12 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Transversais
          </h3>
          <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {softSkills.map((skill) => (
              <li key={skill.title} className="border-l-2 border-signal pl-4">
                <p className="font-semibold">{skill.title}</p>
                <p className="text-sm text-muted-foreground">{skill.note}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 font-mono text-xs uppercase tracking-wider text-muted-foreground">Línguas</h3>
          <ul className="mt-5 flex flex-wrap gap-3">
            {languages.map((language) => (
              <li key={language.name} className="rounded-lg border border-border bg-card px-4 py-2.5">
                <span className="font-semibold">{language.name}</span>
                <span className="ml-2 font-mono text-xs text-muted-foreground">{language.level}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projetos" index="04" title="Projetos e evidências">
          <div className="grid gap-6">
            {projects.map((project) => (
              <article
                key={project.title}
                className={
                  project.placeholder
                    ? "rounded-xl border-2 border-dashed border-border p-6 sm:p-8"
                    : "rounded-xl border border-border bg-card p-6 shadow-xs sm:p-8"
                }
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
                  {project.placeholder ? <Todo /> : null}
                </div>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{project.meta}</p>
                <dl
                  className={`mt-6 grid gap-5 sm:grid-cols-3 ${project.placeholder ? "text-muted-foreground" : ""}`}
                >
                  {(
                    [
                      ["Objetivo", project.goal],
                      ["O que fiz", project.did],
                      ["Resultado", project.result],
                    ] as const
                  ).map(([label, text]) => (
                    <div key={label}>
                      <dt className="font-mono text-xs uppercase tracking-wider text-accent-foreground">
                        {label}
                      </dt>
                      <dd className="mt-2 text-[15px] leading-relaxed">{text ?? <Todo />}</dd>
                    </div>
                  ))}
                </dl>
                {project.tags.length > 0 ? (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-accent px-2.5 py-1 font-mono text-xs text-accent-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </Section>

        <Section id="interesses" index="05" title="Interesses">
          {interestsArePlaceholder ? (
            <p className="mb-5">
              <Todo />
            </p>
          ) : null}
          <ul className="grid gap-4 sm:grid-cols-3">
            {interests.map((interest) => (
              <li
                key={interest.title}
                className={
                  interestsArePlaceholder
                    ? "rounded-lg border-2 border-dashed border-border p-5 text-muted-foreground"
                    : "rounded-lg border border-border bg-card p-5"
                }
              >
                <p className="font-semibold">{interest.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{interest.note}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="pitch" index="06" title="Pitch">
          {links.videoFile ? (
            <div className="max-w-[340px]">
              <div className="aspect-[9/16] overflow-hidden rounded-xl border border-border bg-ink shadow-xs">
                <video
                  src={links.videoFile}
                  {...(links.videoPoster ? { poster: links.videoPoster } : {})}
                  controls
                  playsInline
                  preload="none"
                  aria-label={`Vídeo de apresentação de ${profile.name}`}
                  className="size-full object-cover"
                />
              </div>
              {links.video ? (
                <a
                  href={links.video}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline decoration-signal decoration-2 underline-offset-4"
                >
                  <PlayCircle className="size-4" aria-hidden />
                  Ver no YouTube
                </a>
              ) : null}
            </div>
          ) : (
            <div
              data-testid="pitch-placeholder"
              className="flex aspect-[9/16] max-w-[340px] flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border p-6 text-center text-muted-foreground"
            >
              <PlayCircle className="size-12" aria-hidden />
              <Todo />
              <p className="text-sm">Vídeo de apresentação</p>
            </div>
          )}
        </Section>

        {/* Contacto */}
        <section id="contacto" className="scroll-mt-14 bg-ink text-ink-foreground">
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
            <p className="font-mono text-xs text-signal">07</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Contacto e ligações</h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-block break-all text-2xl font-medium underline decoration-signal decoration-2 underline-offset-8 sm:text-3xl"
            >
              {profile.email}
            </a>

            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              <li>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-full items-center justify-between gap-3 rounded-lg border border-ink-foreground/20 p-5 transition-colors hover:bg-ink-foreground/10"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <Linkedin className="size-5 text-signal" aria-hidden />
                    Perfil de LinkedIn
                  </span>
                  <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
                </a>
              </li>
              <li>
                <a
                  href={links.cv}
                  download={links.cvFilename}
                  className="flex h-full items-center justify-between gap-3 rounded-lg border border-ink-foreground/20 p-5 transition-colors hover:bg-ink-foreground/10"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <Download className="size-5 text-signal" aria-hidden />
                    CV em PDF
                  </span>
                  <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
                </a>
              </li>
              <li>
                {links.video ? (
                  <a
                    href={links.video}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-full items-center justify-between gap-3 rounded-lg border border-ink-foreground/20 p-5 transition-colors hover:bg-ink-foreground/10"
                  >
                    <span className="flex items-center gap-3 font-medium">
                      <PlayCircle className="size-5 text-signal" aria-hidden />
                      Vídeo de apresentação
                    </span>
                    <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
                  </a>
                ) : (
                  <div
                    data-testid="video-placeholder"
                    className="flex h-full items-center justify-between gap-3 rounded-lg border-2 border-dashed border-ink-foreground/30 p-5 text-ink-muted"
                  >
                    <span className="flex items-center gap-3 font-medium">
                      <PlayCircle className="size-5" aria-hidden />
                      Vídeo de apresentação
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-signal">
                      Por preencher
                    </span>
                  </div>
                )}
              </li>
            </ul>

            <p className="mt-14 font-mono text-xs text-ink-muted">
              © {profile.name} · TEOE 2026/2027
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
