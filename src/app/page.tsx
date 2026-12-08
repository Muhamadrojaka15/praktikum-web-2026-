import { Droplets, ExternalLink, FolderGit2, Globe, Mail, MessageCircle, Link2, MapPin, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { IdCard } from "@/components/aceternity/IdCard";
import { SkillBar } from "@/components/aceternity/SkillBar";
import { Marquee } from "@/components/magic/Marquee";
import { Section, splitLines, splitTags } from "@/components/sections/Section";
import { Timeline } from "@/components/sections/Timeline";
import {
  about,
  certificates,
  education,
  focus,
  home,
  organizations,
  projects,
  skills,
  stats,
} from "@/data/portfolio";

const ICONS = { globe: Globe, droplets: Droplets };

const NAV = [
  ["tentang", "Tentang"],
  ["pendidikan", "Pendidikan"],
  ["organisasi", "Organisasi"],
  ["proyek", "Proyek"],
  ...(certificates.length ? [["sertifikasi", "Sertifikasi"]] : []),
  ["keahlian", "Keahlian"],
  ["kontak", "Kontak"],
];

export default function HomePage() {
  const groups = Array.from(new Set(skills.map((s) => s.sub)));
  const wa = home.phone.replace(/\D/g, "");

  return (
    <div className="relative min-h-screen overflow-x-clip selection:bg-primary/40">
      {/* Navbar */}
      <header className="fixed inset-x-0 top-3 z-30 flex justify-center px-3">
        <nav
          aria-label="Navigasi utama"
          className="flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-border bg-card/80 p-1.5 shadow-xl backdrop-blur-md [scrollbar-width:none]"
        >
          <a
            href="#home"
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold text-glow"
          >
            Rojaka
          </a>
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="relative isolate overflow-hidden">
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#6aa0ff" />
        <div className="relative z-10 mx-auto grid min-h-screen max-w-5xl items-center gap-6 px-6 pb-16 pt-28 md:grid-cols-[1.2fr_1fr]">
          <div className="text-center md:text-left">
            <p className="text-xl font-semibold text-glow md:text-2xl">{home.hi}</p>
            <h1 className="mt-1 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-5xl font-extrabold leading-[1.05] tracking-tight text-transparent md:text-6xl">
              {home.name}
            </h1>
            <p className="mt-4 text-lg font-semibold">{home.role}</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground md:mx-0">
              {home.desc}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
              <Button asChild>
                <a href="#proyek">Lihat Proyek</a>
              </Button>
              <Button asChild variant="outline">
                <a href="#kontak">Hubungi Saya</a>
              </Button>
            </div>
          </div>
          <IdCard
            name={home.name}
            badge={home.badge}
            tag={home.tag}
            date={home.cardDate}
            photo={home.photo}
          />
        </div>
      </section>

      <Marquee
        className="py-4"
        items={["HTML", "CSS", "JavaScript", "Python", "C++", "Git", "GitHub", "Google Colab", "Next.js", "Tailwind CSS"]}
      />

      <main>
        {/* Tentang */}
        <Section id="tentang" title="Tentang Saya">
          <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">{about.title}</CardTitle>
                <CardDescription className="flex items-center gap-1.5">
                  <MapPin className="size-3.5" /> {about.ttl} · Domisili {about.dom}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{about.text}</p>
                <dl className="mt-5 flex flex-wrap gap-8">
                  {stats.map((s) => (
                    <div key={s.k}>
                      <dt className="text-xs text-muted-foreground">{s.k}</dt>
                      <dd className="font-display text-2xl font-bold">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground">Fokus saat ini</h3>
              {focus.map((f) => (
                <div key={f.t} className="rounded-xl border bg-card p-4">
                  <p className="font-semibold">{f.t}</p>
                  <p className="text-sm text-muted-foreground">{f.s}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="pendidikan" title="Pendidikan">
          <Timeline items={education} />
        </Section>

        <Section id="organisasi" title="Organisasi">
          <Timeline items={organizations} />
        </Section>

        {/* Proyek */}
        <Section id="proyek" title="Proyek Unggulan">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => {
              const Icon = ICONS[p.icon];
              return (
                <AnimatedCard key={p.title} delay={i * 0.1}>
                  <Card className="h-full justify-between transition-colors hover:border-primary/60">
                    <CardHeader>
                      <div className="mb-2 flex size-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                        <Icon className="size-5 text-glow" />
                      </div>
                      <CardTitle className="text-lg">{p.title}</CardTitle>
                      <CardDescription>{p.sub}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                        {splitLines(p.desc).map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5">
                        {splitTags(p.tags).map((t) => (
                          <Badge key={t} variant="outline">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    {p.link && (
                      <CardFooter>
                        <Button asChild variant="ghost" size="sm" className="w-full justify-between text-glow">
                          <a href={p.link} target="_blank" rel="noopener noreferrer">
                            Detail Proyek
                            <ExternalLink />
                          </a>
                        </Button>
                      </CardFooter>
                    )}
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </Section>

        {certificates.length > 0 && (
          <Section id="sertifikasi" title="Sertifikasi">
            <div className="grid gap-4 md:grid-cols-2">
              {certificates.map((c) => (
                <Card key={c.title}>
                  <CardHeader>
                    <Award className="size-5 text-glow" />
                    <CardTitle>{c.title}</CardTitle>
                    <CardDescription>
                      {c.sub} · {c.date}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </Section>
        )}

        {/* Keahlian */}
        <Section id="keahlian" title="Keahlian">
          <div className="grid gap-6 md:grid-cols-3">
            {groups.map((g) => (
              <Card key={g}>
                <CardHeader>
                  <CardTitle>{g}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {skills
                    .filter((s) => s.sub === g)
                    .map((s) => (
                      <SkillBar key={s.title} title={s.title} level={s.level} />
                    ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Kontak */}
        <Section id="kontak" title="Kontak">
          <p className="mb-6 max-w-md text-sm text-muted-foreground">
            Terbuka untuk magang, kolaborasi proyek, dan diskusi seputar pengembangan web.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={`mailto:${home.email}`}>
                <Mail />
                {home.email}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                WhatsApp
              </a>
            </Button>
            {home.github && (
              <Button asChild size="lg" variant="outline">
                <a href={home.github} target="_blank" rel="noopener noreferrer">
                  <FolderGit2 />
                  GitHub
                </a>
              </Button>
            )}
            {home.linkedin && (
              <Button asChild size="lg" variant="outline">
                <a href={home.linkedin} target="_blank" rel="noopener noreferrer">
                  <Link2 />
                  LinkedIn
                </a>
              </Button>
            )}
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {home.name}. Dibangun dengan Next.js, shadcn/ui, Motion & Lucide.
      </footer>
    </div>
  );
}
