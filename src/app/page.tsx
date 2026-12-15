// app/page.tsx
import Link from "next/link";
import SiteNav from "@/app/components/SiteNav";
import SiteFooter from "@/app/components/SiteFooter";
import { FEATURED_PROJECTS, SITE, CURRENT, WORK_LOGOS, projectSlug } from "@/app/lib/site";
import Image from "next/image";

const HOME_PROJECT_SLUGS = new Set([
  // "deep-learning-based-rf-signal-detection-and-classification-for-drone-surveillance",
  "graph-neural-networks-gnns-for-nuclear-particle-tracking",
  "cfd-and-structural-simulations",
  "measurement-of-neutrons-electromagnetic-form-factor-at-high-momentum-transfer",
  // "wind-turbine-blade-design-optimization-using-cfd-simulations",
  // "nuclear-detector-fixtures",
]);
const TILE_BGS = ["bg-white", "bg-zinc-50", "bg-sky-50"] as const;
const TILE_ACCENTS = [
  "bg-indigo-600",
  "bg-sky-600",
  "bg-emerald-600",
  "bg-amber-500",
  "bg-rose-600",
  "bg-zinc-900/30",
] as const;

function bgForIndex(i: number) {
  return TILE_BGS[i % TILE_BGS.length];
}
function accentForIndex(i: number) {
  return TILE_ACCENTS[i % TILE_ACCENTS.length];
}
function ProjectsTilesHome() {
  const projects = Array.from(HOME_PROJECT_SLUGS)
    .map((slug) => FEATURED_PROJECTS.find((p) => projectSlug(p) === slug))
    .filter((p): p is (typeof FEATURED_PROJECTS)[number] => Boolean(p));
  return (
    <section className="border-t border-zinc-200/70 bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 pt-6.95 pb-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Projects
            </p>
            <h2 className="mt-2 text-xl font-semibold text-zinc-900">
              Selected work
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              A few highlights—see the full list for more.
            </p>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-zinc-700 hover:underline underline-offset-4"
          >
            View all →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const slug = projectSlug(p);
            const cover = p.images?.[0];
            const bg = bgForIndex(i);
            const accent = accentForIndex(i);
            return (
              <Link
                key={slug}
                href={`/projects/${slug}`}
                className={[
                  "group block min-w-0",
                  "border border-zinc-200/70",
                  "transition",
                  "hover:-translate-y-0.5 hover:shadow-md",
                  "focus:outline-none focus:ring-2 focus:ring-zinc-900/20",
                  bg,
                ].join(" ")}
              >
                <div className={`h-1 w-full ${accent}`} />
                {cover?.src ? (
                  <div className="project-tile-media bg-white/60 ring-1 ring-black/5">
                    <Image
                      src={cover.src}
                      alt={cover.alt ?? p.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                      priority={false}
                    />
                  </div>
                ) : (
                  <div className="project-tile-media bg-white/60 ring-1 ring-black/5" />
                )}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="min-w-0 text-lg font-semibold text-zinc-900 group-hover:underline underline-offset-8 decoration-zinc-300">
                      {p.title}
                    </h3>
                    <span className="shrink-0 text-sm text-zinc-500">→</span>
                  </div>
                  {p.tagline ? (
                    <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                      {p.tagline}
                    </p>
                  ) : null}
                  {(p.tags ?? []).length ? (
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-zinc-600">
                      {(p.tags ?? []).slice(0, 6).map((t: string) => (
                        <span key={t} className="border-b border-zinc-300/70 pb-0.5">
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  {/* {(p.highlights ?? []).length ? (
                    <ul className="mt-5 space-y-1.5 text-sm text-zinc-700/90">
                      {(p.highlights ?? []).slice(0, 2).map((h: string, idx: number) => (
                        <li key={idx}>• {h}</li>
                      ))}
                    </ul>
                  ) : null} */}
                  {p.tagline ? (
                    <p className="mt-4 text-sm text-zinc-700/90 line-clamp-2">
                      {p.tagline}
                    </p>
                  ) : null}

                  <div className="mt-6 inline-flex items-center gap-2 border-b-2 border-zinc-900 pb-1 text-sm font-semibold text-zinc-900 group-hover:border-zinc-600">
                    See details <span aria-hidden>→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LogoMark({ src, alt }: { src: string; alt: string }) {
  const isSvg = src.toLowerCase().endsWith(".svg");
  const cls =
    "h-20 sm:h-24 md:h-26 w-auto max-w-full object-contain opacity-70 transition group-hover:opacity-100";

  if (isSvg) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={cls} />;
  }

  return <Image src={src} alt={alt} width={700} height={350} className={cls} />;
}
function LogoStrip({ logos }: { logos: Array<{ name: string; src: string }> }) {
  return (
    <section className="border-t border-zinc-200/70 bg-white">
      {/* <div className="mx-auto w-full max-w-6xl px-5 py-78"> */}
      <div className="mx-auto w-full max-w-6xl px-5 pt-32 pb-88">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Places I’ve worked
            </p>
            <h2 className="mt-2 text-xl font-semibold text-zinc-900">
              Teams & organizations
            </h2>
          </div>
        </div>
        <div className="mt-30 grid grid-cols-2 items-center gap-x-10 gap-y-8 sm:grid-cols-3 md:grid-cols-5">
          {logos.map((logo) => (
            <div key={logo.name} className="group flex min-w-0 items-center justify-center">
              <LogoMark src={logo.src} alt={logo.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function SkillsSection() {
  const SKILLS = [
    {
      title: "Mechanical Engineering",
      items: [
        "CFD, FEA, numerical simulation",
        "SolidWorks, ANSYS",
        "NDT and experimental testing",
      ],
    },
    {
      title: "Programming & Scientific Computing",
      items: [
        "Python, C++, MATLAB",
        "NumPy, Pandas, SciPy",
        "Git, Linux/UNIX, shell scripting",
      ],
    },
    {
      title: "Machine Learning",
      items: [
        "PyTorch, scikit-learn",
        "GNNs, Transformers, CNNs, LSTMs",
        "Classification, regression, clustering",
      ],
    },
    {
      title: "Embedded & Electrical Systems",
      items: [
        "Microcontroller programming",
        "Digital signal processing",
        "FPGA and ASIC design (through coursework and projects)",
      ],
    },
    {
      title: "Data Analysis & Visualization",
      items: [
        "Matplotlib, Plotly, Seaborn",
        "ROOT",
        "Statistical and experimental data analysis",
      ],
    },
  ];
  return (
    <section className="border-t border-zinc-200/70 bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-36">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Skills
        </p>
        <h2 className="mt-2 text-xl font-semibold text-zinc-900">
          Cross-disciplinary toolkit
        </h2>
        <div className="mt-20 grid grid-cols-1 gap-x-18 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s) => (
            <div key={s.title} className="min-w-0">
              <h3 className="text-sm font-semibold text-zinc-900">{s.title}</h3>
              <div className="mt-3 h-px w-10 bg-zinc-200" />
              <ul className="mt-3 space-y-1.5 text-sm text-zinc-700">
                {s.items.map((it) => (
                  <li key={it}>• {it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NavTiles() {
  const tiles = [
    { title: "About", desc: "Short bio + focus areas.", href: "/about" },
    { title: "Projects", desc: "Selected work with full detail pages.", href: "/projects" },
    { title: "Publications", desc: "Thesis, papers, notes, talks.", href: "/publications" },
    { title: "Experience", desc: "Timeline + key contributions.", href: "/experience" },
  ];
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-900">Explore</h2>
          <p className="mt-1 text-sm text-zinc-600">Quick links into more info.</p>
        </div>
      </div>
      <div className="mt-10 divide-y divide-zinc-200">
        {tiles.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group block py-7"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-2xl font-semibold tracking-tight text-zinc-900 group-hover:underline underline-offset-8 decoration-zinc-300">
                    {t.title}
                  </h3>
                  <span className="text-sm text-zinc-500">→</span>
                </div>
                <p className="mt-2 max-w-2xl text-sm text-zinc-600">
                  {t.desc}
                </p>
              </div>

              <div className="hidden sm:block text-xs font-medium text-zinc-500 group-hover:text-zinc-700 transition">
                Open
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function AboutPreviewCombined() {
  const professional =
    "Cross-disciplinary engineer-scientist spanning mechanical design/build, instrumentation, electrical/DAQ-adjacent workflows, and ML/data pipelines. I work best owning problems end-to-end: design → simulate → build → test → iterate in collaborative teams.";

  const personal =
    "Outside work, I enjoy building things, exploring new places, photography/video, and live music, especially projects that mix creativity with engineering.";
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-52 sm:pt-12 sm:pb-52 lg:pt-16 lg:pb-44">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900">About</h2>
            <p className="mt-30 text-sm text-zinc-600"></p>
          </div>
          <a href="/about" className="text-sm font-medium text-zinc-700 hover:underline">
            Read more →
          </a>
        </div>
        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="max-w-prose">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
              Professional
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              {professional}{" "}
              <a href="/about#professional" className="font-semibold text-indigo-700 hover:underline">
                More…
              </a>
            </p>
          </div>
          <div className="max-w-prose lg:border-l lg:border-zinc-900/10 lg:pl-10">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Personal
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">
              {personal}{" "}
              <a href="/about#personal" className="font-semibold text-blue-700 hover:underline">
                More…
              </a>
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="/about#professional"
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition"
          >
            Professional details
          </a>
          <a
            href="/about#personal"
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 transition"
          >
            Personal
          </a>
        </div>
      </div>
    </section>
  );
}

function CurrentStatus() {
  return (
    <section className="w-full bg-indigo-50">
      <div className="mx-auto w-full max-w-6xl px-5 viewport-min-height flex items-center">
        <div className="w-full py-10">
          <div className="grid gap-20 md:grid-cols-2 md:items-start">
            {/* Left */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                Current
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-zinc-900">
                {CURRENT.title}
              </h2>

              <p className="mt-2 text-base text-zinc-800">{CURRENT.org}</p>
              <p className="mt-1 text-sm text-zinc-700">{CURRENT.supervisor}</p>
              <p className="mt-1 text-sm text-zinc-700">{CURRENT.location}</p>
            </div>
            {/* Right */}
            <div className="md:border-l md:border-zinc-900/10 md:pl-10">
              <p className="text-sm font-semibold text-zinc-900">Focus right now</p>
              <ul className="mt-3 space-y-1 text-sm text-zinc-700">
                {CURRENT.focus.map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm font-medium text-zinc-800">
                {CURRENT.availability}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function HeroWix() {
  return (
    <section className="relative viewport-min-height overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Hero background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-zinc-950/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/70" />
      </div>
      {/* Content (centered vertically) */}
      <div className="relative mx-auto flex viewport-min-height w-full max-w-6xl items-center px-5 pt-20 pb-16">
        <div className="grid w-full gap-10 lg:grid-cols-5 lg:items-start">
          {/* Left */}
          <div className="lg:col-span-3">
            <p className="text-sm font-medium text-zinc-200">{SITE.location}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-6xl leading-[1.02]">
              {SITE.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-zinc-200 sm:text-xl leading-relaxed">
              {SITE.tagline}
            </p>
            {SITE.secondaryTagline && (
              <p className="mt-2 text-sm text-zinc-400">
                {SITE.secondaryTagline}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/cv.pdf"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition"
              >
                Download CV
              </a>
              <a
                href="/projects"
                className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15 transition"
              >
                View Projects
              </a>
              <a
                href="/about"
                className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15 transition"
              >
                About
              </a>
            </div>
          </div>
          {/* Right: Current (NO BOX) */}
          <div className="lg:col-span-2 lg:justify-self-end">
            <div className="lg:border-l lg:border-white/20 lg:pl-8">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                Current
              </p>

              <p className="mt-3 text-base font-semibold text-white">
                {SITE.currentTitle}
              </p>
              <p className="mt-1 text-sm text-white/75">{SITE.currentOrg}</p>
              <div className="mt-6 space-y-2 text-sm text-white/85">
                <p>
                  <span className="text-white/60">Email: </span>
                  <a className="font-medium hover:underline" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </p>
                {SITE.phone ? (
                  <p>
                    <span className="text-white/60">Phone: </span>
                    <span className="font-medium">{SITE.phone}</span>
                  </p>
                ) : null}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {SITE.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15 transition"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Optional scroll hint */}
        <a
          href="#worked-with"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white/85 hover:bg-white/15 transition"
        >
          Scroll ↓
        </a>
      </div>
    </section>
  );
}
export default function Page() {
  return (
    <div className="viewport-height flex flex-col overflow-hidden bg-white text-zinc-900">
      <div className="shrink-0">
        <SiteNav />
      </div>

      <main
        className={[
          "min-h-0 flex-1 overflow-y-auto overscroll-y-contain",
          "snap-y snap-mandatory",
          "scroll-smooth motion-reduce:scroll-auto",
          // Adjust this constant if extra space below the navigation is desired.
          "scroll-pt-[0px]",
        ].join(" ")}
      >
        <section className="snap-start section-min-height">
          <HeroWix />
        </section>

        <section className="snap-start section-min-height pb-30">
          <AboutPreviewCombined />
        </section>
        <section id="worked-with" className="snap-start section-min-height">
          <LogoStrip logos={WORK_LOGOS} />
        </section>

        <section className="snap-start section-min-height">
          <CurrentStatus />
        </section>

        <section className="snap-start section-min-height">
          <SkillsSection />
        </section>
        <section className="snap-start section-min-height">
          <ProjectsTilesHome />
        </section>

        <section className="snap-start section-min-height">
          <NavTiles />
        </section>
        <div className="snap-end">
          <SiteFooter />
        </div>
      </main>
    </div>
  );
}
