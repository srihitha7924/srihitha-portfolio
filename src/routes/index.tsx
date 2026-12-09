import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUp,
  Award,
  BookMarked,
  Braces,
  Briefcase,
  Code2,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  FileText,
  GitBranch,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Palette,
  Phone,
  PlayCircle,
  Send,
  Users,
  Server,
  SquareTerminal,
  Cloud,
  type LucideIcon,
} from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { portfolio as p, type Project, type SkillIcon } from "@/content/portfolio";
import { fetchGithubActivity } from "@/lib/github-activity";

const title = `${p.firstLine} ${p.secondLine} — ${p.role}`;
const description = `Portfolio of ${p.firstLine} ${p.secondLine}, ${p.role}: projects, internships, skills and contact details.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Me" },
  { href: "#internships", label: "Internships" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const SKILL_ICONS: Record<SkillIcon, LucideIcon> = {
  code: Code2,
  markup: FileCode2,
  style: Palette,
  script: Braces,
  data: Database,
  git: GitBranch,
  editor: SquareTerminal,
  server: Server,
  cloud: Cloud,
};

const btn =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5";
const btnPrimary = `${btn} bg-primary text-primary-foreground shadow-lift hover:bg-primary/90`;
const btnOutline = `${btn} border border-border bg-card text-foreground shadow-soft hover:border-primary/40`;
const iconBtn =
  "inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:text-primary";

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        {p.experience.length > 0 && <Internships />}
        <Skills />
        <Projects />
        {p.githubUsername && <GithubActivity username={p.githubUsername} />}
        <Contact />
      </main>
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-8 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {p.fullName}. Designed and built by me.
          </p>
          <a href="#home" aria-label="Back to top" className={iconBtn}>
            <ArrowUp className="size-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
        <a href="#home" className="flex items-center gap-2.5 font-display text-lg font-bold">
          <span className="bg-gradient-ring inline-flex size-9 items-center justify-center rounded-xl text-xs font-bold text-primary-foreground">
            {p.initials}
          </span>
          {p.shortName}
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors hover:bg-primary-soft hover:text-accent-foreground ${
                i === 0 ? "bg-primary-soft text-accent-foreground" : "text-muted-foreground"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        {p.resumeUrl ? (
          <a
            href={p.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <FileText className="size-4" /> Resume
          </a>
        ) : (
          <a
            href="#contact"
            className="inline-flex rounded-full bg-ink px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Contact
          </a>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-5xl items-center gap-14 px-5 pb-24 pt-14 md:grid-cols-[1.15fr_1fr] md:pt-20"
    >
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-semibold text-muted-foreground shadow-soft">
          <span className="size-2 rounded-full bg-primary" /> {p.status}
        </span>
        <h1 className="mt-6 text-5xl font-bold leading-[1.05] sm:text-6xl">
          <span className="block">Hi, I'm</span>
          <span className="block">{p.firstLine}</span>
          <span className="block text-primary">{p.secondLine}</span>
        </h1>
        <p className="mt-5 font-display text-xl font-bold sm:text-2xl">
          I'm a <span className="text-primary">{p.role}</span>
        </p>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">{p.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {p.resumeUrl ? (
            <>
              <a href={p.resumeUrl} target="_blank" rel="noreferrer" className={btnPrimary}>
                <Eye className="size-4" /> View Resume
              </a>
              <a
                href={p.resumeDownloadUrl || p.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className={btnOutline}
              >
                <Download className="size-4" /> Download Resume
              </a>
            </>
          ) : (
            <a href="#contact" className={btnPrimary}>
              <Mail className="size-4" /> Contact me
            </a>
          )}
        </div>
        <div className="mt-6 flex gap-3">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={iconBtn}
            >
              <GithubIcon className="size-[18px]" />
            </a>
          )}
          {p.linkedin && (
            <a
              href={p.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className={iconBtn}
            >
              <LinkedinIcon className="size-[18px]" />
            </a>
          )}
          <a
            href={`mailto:${p.email}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Email"
            className={iconBtn}
          >
            <Mail className="size-[18px]" />
          </a>
        </div>
      </div>

      <div className="relative mx-auto flex size-72 items-center justify-center sm:size-80">
        <div className="bg-gradient-halo absolute -inset-12 rounded-full" aria-hidden="true" />
        <div className="bg-gradient-ring relative size-full rounded-full p-1.5 shadow-lift">
          <div className="flex size-full items-center justify-center overflow-hidden rounded-full border-4 border-card bg-surface">
            {p.photo ? (
              <img
                src={p.photo}
                alt={`Portrait of ${p.fullName}`}
                className="size-full scale-110 object-cover object-[50%_46%]"
              />
            ) : (
              <span className="font-display text-7xl font-bold text-primary">{p.initials}</span>
            )}
          </div>
        </div>
        {p.badges[0] && (
          <FloatBadge className="-left-6 top-4" icon={Briefcase} tone="coral" {...p.badges[0]} />
        )}
        {p.badges[1] && (
          <FloatBadge
            className="-right-4 bottom-8"
            icon={GraduationCap}
            tone="primary"
            {...p.badges[1]}
          />
        )}
      </div>
    </section>
  );
}

function FloatBadge(props: {
  className: string;
  icon: LucideIcon;
  tone: "coral" | "primary";
  title: string;
  note: string;
}) {
  const Icon = props.icon;
  return (
    <div
      className={`absolute flex items-center gap-2.5 rounded-2xl border border-border bg-card px-3 py-2 shadow-soft ${props.className}`}
    >
      <span
        className={`inline-flex size-9 items-center justify-center rounded-lg ${
          props.tone === "coral" ? "bg-coral-soft text-coral" : "bg-primary-soft text-primary"
        }`}
      >
        <Icon className="size-4" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-sm font-bold">{props.title}</span>
        <span className="block text-xs text-muted-foreground">{props.note}</span>
      </span>
    </div>
  );
}

function Section(props: {
  id: string;
  tag: string;
  heading: string;
  sub: string;
  alt?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={props.id} className={props.alt ? "bg-surface" : "bg-background"}>
      <div className="mx-auto max-w-5xl px-5 py-20 md:py-24">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full bg-primary-soft px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent-foreground">
            {props.tag}
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{props.heading}</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted-foreground">{props.sub}</p>
        </div>
        {props.children}
      </div>
    </section>
  );
}

function Timeline(props: { items: { period: string; title: string; place: string }[] }) {
  return (
    <ol className="relative space-y-4 border-l-2 border-primary/40 pl-6">
      {props.items.map((e, i) => (
        <li key={e.title} className="relative">
          <span
            className={`absolute -left-[31px] top-6 size-3 rounded-full ring-4 ring-surface ${i === 0 ? "bg-highlight" : "bg-primary"}`}
          />
          <div className="card-soft p-5">
            {e.period && (
              <p className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                {e.period}
                {i === 0 && (
                  <span className="rounded-full bg-coral-soft px-2 py-0.5 text-[10px] normal-case tracking-normal text-coral">
                    Latest
                  </span>
                )}
              </p>
            )}
            <h4 className="text-base font-bold">{e.title}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{e.place}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function About() {
  return (
    <Section
      id="about"
      tag="About me"
      heading="Get to know me"
      sub="A quick introduction and the path that brought me here."
      alt
    >
      <div className="grid gap-8 md:grid-cols-2">
        <div className="card-soft h-fit p-7">
          <h3 className="text-xl font-bold">Who I am</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">{p.about}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {p.stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-secondary p-4">
                <p className="font-display text-2xl font-bold text-primary">{s.value}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.softSkills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border bg-background px-3 py-1 text-sm font-semibold"
              >
                {s}
              </span>
            ))}
          </div>
          {p.languages && (
            <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <Languages className="size-4 text-primary" /> {p.languages}
            </p>
          )}
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="mb-4 text-xl font-bold">Education</h3>
            <Timeline items={p.education} />
          </div>
          <div className="card-soft p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Award className="size-5 text-coral" /> Certifications
            </h3>
            <ul className="mt-3">
              {p.certifications.map((c) => {
                const inner = (
                  <>
                    <span>{c.name}</span>
                    {c.url && <ExternalLink className="size-4 shrink-0 text-primary" />}
                  </>
                );
                const cls =
                  "flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors";
                return (
                  <li key={c.name}>
                    {c.url ? (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`${cls} hover:bg-primary-soft`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <span className={cls}>{inner}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Internships() {
  return (
    <Section
      id="internships"
      tag="Internships"
      heading="College internships"
      sub="Internships I completed during my B.Tech."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {p.experience.map((e) => (
          <article key={e.title} className="card-soft flex flex-col p-7">
            <div className="flex items-center gap-4">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <Briefcase className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {e.period}
                </p>
                <h3 className="mt-1 text-lg font-bold leading-snug">{e.title}</h3>
                <p className="text-sm text-muted-foreground">{e.place}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" /> {pt}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
              {e.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-bold text-accent-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function SkillGrid(props: { heading: string; items: { name: string; icon: SkillIcon }[] }) {
  return (
    <div>
      <h3 className="mb-4 text-lg font-bold">{props.heading}</h3>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {props.items.map((s) => {
          const Icon = SKILL_ICONS[s.icon];
          return (
            <div key={s.name} className="card-soft flex flex-col items-center gap-3 px-2 py-5">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <Icon className="size-6" />
              </span>
              <span className="text-sm font-semibold">{s.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <Section
      id="skills"
      tag="Skills"
      heading="Skills & tools"
      sub="The languages and tools I use to design, build and ship."
      alt
    >
      <div className="grid gap-10 md:grid-cols-2">
        <SkillGrid heading="Tech skills" items={p.techSkills} />
        <SkillGrid heading="Tools & platforms" items={p.tools} />
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card-soft flex flex-col overflow-hidden">
      <div className="relative aspect-[16/9] bg-primary-soft">
        {project.image && (
          <img
            src={project.image}
            alt={`${project.title} cover`}
            loading="lazy"
            className="size-full object-cover"
          />
        )}
        {project.label && (
          <span className="absolute left-3 top-3 rounded-full bg-card px-2.5 py-1 text-xs font-bold shadow-soft">
            {project.label}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold leading-snug">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <ul className="mt-3 space-y-1.5 text-sm">
          {project.points.map((pt) => (
            <li key={pt} className="flex gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" /> {pt}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-bold text-accent-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        {(project.github || project.demo) && (
          <div className="mt-auto flex gap-3 pt-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className={`${btnOutline} flex-1 px-3 py-2`}
              >
                <GithubIcon className="size-4" /> GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className={`${btnPrimary} flex-1 px-3 py-2`}
              >
                <PlayCircle className="size-4" /> Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <Section
      id="projects"
      tag="Projects"
      heading="Things I've built"
      sub="Selected work from my projects and internships."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {p.projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}

function GithubActivity({ username }: { username: string }) {
  const [calendarFailed, setCalendarFailed] = useState(false);
  const copy = p.githubActivity;
  const { data } = useQuery({
    queryKey: ["github-user", username],
    queryFn: () => fetchGithubActivity(username),
    staleTime: 1000 * 60 * 30,
    retry: false,
  });
  const summary = data?.summary;
  const tile = "card-soft flex items-center gap-4 p-5";
  const circle = "inline-flex size-12 shrink-0 items-center justify-center rounded-full";

  return (
    <Section
      id="github"
      tag="GitHub"
      heading={copy.heading}
      sub={copy.intro}
      alt
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {data?.profile && <div className={tile}>
          <span className={`${circle} bg-primary-soft text-primary`}>
            <BookMarked className="size-5" />
          </span>
          <span>
            <span className="block font-display text-2xl font-bold">
              {data.profile.public_repos}
            </span>
            <span className="text-sm text-muted-foreground">{copy.repositories}</span>
          </span>
        </div>}
        {data?.profile && <div className={tile}>
          <span className={`${circle} bg-coral-soft text-coral`}>
            <Users className="size-5" />
          </span>
          <span>
            <span className="block font-display text-2xl font-bold">{data.profile.followers}</span>
            <span className="text-sm text-muted-foreground">{copy.followers}</span>
          </span>
        </div>}
        <a
          href={p.github}
          target="_blank"
          rel="noreferrer"
          className={`${tile} transition-colors hover:border-primary/40`}
        >
          <span className={`${circle} bg-ink text-primary-foreground`}>
            <GithubIcon className="size-6" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display font-bold">@{username}</span>
            <span className="text-sm font-medium text-primary">{copy.profile}</span>
          </span>
        </a>
      </div>

      {summary && <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="card-soft p-6">
          <h3 className="mb-5 text-sm font-bold">{copy.stats}</h3>
          <dl className="grid grid-cols-2 gap-5">
            {[{ label: copy.stars, value: summary.stars }, { label: copy.forks, value: summary.forks }].map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-3xl font-bold text-primary">{stat.value}</dd>
                <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        {summary.languages.length > 0 && <div className="card-soft p-6">
          <h3 className="mb-1 text-sm font-bold">{copy.languages}</h3>
          <p className="mb-4 text-xs text-muted-foreground">{copy.languageNote}</p>
          <div className="space-y-3">
            {summary.languages.map(([language, count]) => (
              <div key={language}>
                <div className="mb-1 flex justify-between gap-3 text-sm">
                  <span>{language}</span>
                  <span className="text-muted-foreground">{Math.round(count / summary.languageTotal * 100)}%</span>
                </div>
                <progress value={count} max={summary.languageTotal} aria-label={language} className="github-language-bar" />
              </div>
            ))}
          </div>
        </div>}
      </div>}

      {!calendarFailed && <div className="card-soft mt-4 overflow-x-auto p-6">
        <h3 className="mb-4 text-sm font-bold">{copy.calendar}</h3>
        <img
          src={`${copy.calendarUrl}${encodeURIComponent(username)}`}
          alt={`${username}'s ${copy.calendarAlt}`}
          onError={() => setCalendarFailed(true)}
          loading="lazy"
          className="w-full min-w-[640px]"
        />
      </div>}
    </Section>
  );
}

function ContactRow(props: {
  icon: ReactNode;
  tone: string;
  label: string;
  value: string;
  href?: string;
}) {
  const body = (
    <>
      <span
        className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full ${props.tone}`}
      >
        {props.icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-muted-foreground">{props.label}</span>
        <span className="block truncate font-display text-sm font-bold">{props.value}</span>
      </span>
    </>
  );
  const cls = "card-soft flex items-center gap-4 p-4 transition-transform";
  return props.href ? (
    <a
      href={props.href}
      target="_blank"
      rel="noreferrer"
      className={`${cls} hover:-translate-y-0.5`}
    >
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const input =
    "mt-1.5 w-full rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring";

  function submit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.open(`mailto:${p.email}?subject=${subject}&body=${body}`, "_blank");
  }

  const strip = (u: string) => u.replace(/^https?:\/\//, "");

  return (
    <Section id="contact" tag="Contact" heading="Let's work together" sub={p.contactLine}>
      <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="min-w-0 space-y-3">
          <ContactRow
            icon={<Mail className="size-5" />}
            tone="bg-primary-soft text-primary"
            label="Email"
            value={p.email}
            href={`mailto:${p.email}`}
          />
          <ContactRow
            icon={<Phone className="size-5" />}
            tone="bg-coral-soft text-coral"
            label="Phone"
            value={p.phone}
            href={`tel:${p.phone.replace(/\s/g, "")}`}
          />
          {p.linkedin && (
            <ContactRow
              icon={<LinkedinIcon className="size-5" />}
              tone="bg-primary-soft text-primary"
              label="LinkedIn"
              value={strip(p.linkedin)}
              href={p.linkedin}
            />
          )}
          {p.github && (
            <ContactRow
              icon={<GithubIcon className="size-5" />}
              tone="bg-ink text-primary-foreground"
              label="GitHub"
              value={strip(p.github)}
              href={p.github}
            />
          )}
          <ContactRow
            icon={<MapPin className="size-5" />}
            tone="bg-coral-soft text-coral"
            label="Location"
            value={p.location}
          />
        </div>

        <form onSubmit={submit} className="card-soft p-7 shadow-lift">
          <h3 className="text-xl font-bold">Send me a message</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-bold">
              Name
              <input
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className={input}
              />
            </label>
            <label className="text-sm font-bold">
              Email
              <input
                required
                type="email"
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={input}
              />
            </label>
          </div>
          <label className="mt-4 block text-sm font-bold">
            Message
            <textarea
              required
              maxLength={1000}
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder={`Hi ${p.shortName}, I'd like to talk about...`}
              className={input}
            />
          </label>
          <button type="submit" className={`${btnPrimary} mt-5 w-full`}>
            <Send className="size-4" /> Send message
          </button>
        </form>
      </div>
    </Section>
  );
}
