import {
  about,
  academicWriting,
  academicWritingIntro,
  certifications,
  certificationsIntro,
  contact,
  footer,
  hero,
  nav,
  practice,
  projects,
  projectsIntro,
  publications,
  publicationsIntro,
  research,
  researchIntro,
  site,
  zorra,
} from "@/content";

function HeroLede({ text }: { text: string }) {
  const phrase = "human behaviour";
  const at = text.indexOf(phrase);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="marker">{phrase}</span>
      {text.slice(at + phrase.length)}
    </>
  );
}

function Chapter({
  id,
  title,
  lede,
  wash,
  featured,
  children,
}: {
  id: string;
  title: string;
  lede?: string;
  wash?: boolean;
  featured?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`border-t border-rule ${wash ? "wash" : ""}`}>
      <div className={`mx-auto max-w-6xl px-5 ${featured ? "py-24 sm:py-32" : "py-20 sm:py-28"}`}>
        <h2 className="max-w-[18ch] font-editorial text-[clamp(2.6rem,5.5vw,4.4rem)] font-light leading-[1.05] tracking-[-0.03em]">
          {title}
        </h2>
        {lede ? (
          <p
            className={`mt-8 max-w-[66ch] leading-[1.7] ${
              featured ? "text-[1.2rem] text-ink" : "text-[1.08rem] text-muted"
            }`}
          >
            {lede}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <header className="sticky top-0 z-10 border-b border-rule bg-bg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-5 py-4">
          <a href="#top" className="font-editorial text-lg text-ink no-underline">
            {site.name}
          </a>
          <nav aria-label="Primary">
            <ul className="flex list-none flex-wrap gap-x-5 gap-y-2 p-0 font-technical text-[0.95rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-ink no-underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="wash" aria-labelledby="hero-heading">
          <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pb-28 sm:pt-24">
            <h1
              id="hero-heading"
              className="max-w-[12ch] font-editorial text-[clamp(3.2rem,9vw,6.4rem)] font-light leading-[0.95] tracking-[-0.035em]"
            >
              {hero.title}
            </h1>
            <p className="mt-8 max-w-[38rem] text-[1.2rem] leading-[1.6] text-ink">
              <HeroLede text={hero.lede} />
            </p>
            <p className="mt-5 max-w-[40rem] text-[1.05rem] leading-[1.7] text-muted">{hero.support}</p>
            <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[1.05rem]">
              <a href={hero.primary.href} className="text-accent underline decoration-1 underline-offset-[0.18em]">
                {hero.primary.label}
              </a>
              <a href={hero.secondary.href} className="text-accent underline decoration-1 underline-offset-[0.18em]">
                {hero.secondary.label}
              </a>
            </p>
          </div>
        </section>

        <Chapter id="about" title={about.title}>
          <div className="mt-10 max-w-[66ch] space-y-5 text-[1.08rem] leading-[1.75]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Chapter>

        <section id="zorra" className="wash border-t border-rule">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
            <h2 className="font-editorial text-[clamp(2.6rem,6vw,4.8rem)] font-light leading-[1.02] tracking-[-0.03em]">
              {zorra.parent}
            </h2>
            <p className="mt-5 max-w-[18ch] font-editorial text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] tracking-[-0.03em]">
              {zorra.parentTagline}
            </p>
            <p className="mt-4 font-editorial text-[1.25rem] italic leading-snug text-accent">
              {zorra.brandLine}
            </p>
            <dl className="mt-12 max-w-3xl border-t border-rule">
              {zorra.companyFacts.map((fact) => (
                <div key={fact.label} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-technical text-sm text-accent">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 max-w-[66ch] space-y-5 text-[1.08rem] leading-[1.75]">
              {zorra.company.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 id="cognia" className="mt-20 font-editorial text-[clamp(2.2rem,4.5vw,3.4rem)] font-light leading-[1.05] tracking-[-0.03em]">
              {zorra.product}
            </h3>
            <p className="mt-4 max-w-[16ch] font-editorial text-[clamp(1.7rem,3vw,2.4rem)] font-light leading-snug">
              {zorra.headline}
            </p>
            <p className="mt-6 max-w-[66ch] text-[1.05rem] leading-[1.75]">
              {zorra.nameBefore}
              <em>{zorra.nameLatin[0]}</em>
              {" and "}
              <em>{zorra.nameLatin[1]}</em>
              {zorra.nameAfter}
            </p>
            <p className="mt-5 max-w-[66ch] text-[1.08rem] leading-[1.75]">{zorra.intro}</p>

            <div className="mt-16 max-w-[66ch] space-y-5 text-[1.05rem] leading-[1.75]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">The problem</h4>
              {zorra.problem.map((paragraph) => (
                <p key={paragraph} className="text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14 max-w-[66ch] space-y-5 text-[1.05rem] leading-[1.75]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">{zorra.whyTitle}</h4>
              {zorra.why.map((paragraph) => (
                <p key={paragraph} className="text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">Intellectual foundation</h4>
              <p className="mt-5 text-[1.05rem] leading-[1.75] text-muted">{zorra.foundationIntro}</p>
              <ul className="mt-6 list-none space-y-5 p-0">
                {zorra.foundation.map((item) => (
                  <li key={item.name} className="border-t border-rule pt-4">
                    <p className="text-ink">{item.name}</p>
                    <p className="mt-1 text-[1.02rem] leading-[1.65] text-muted">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 max-w-[66ch] space-y-5 text-[1.05rem] leading-[1.75]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">{zorra.capabilitiesTitle}</h4>
              <p className="text-muted">{zorra.capabilitiesIntro}</p>
              <ul className="list-none space-y-5 p-0">
                {zorra.capabilities.map((item) => (
                  <li key={item.name} className="border-t border-rule pt-4">
                    <p className="text-ink">{item.name}</p>
                    <p className="mt-1 text-muted">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">Architecture</h4>
              <p className="mt-5 max-w-[66ch] text-[1.05rem] leading-[1.75] text-muted">{zorra.architectureNote}</p>
              <figure className="mt-8 max-w-3xl">
                <figcaption className="max-w-[66ch] text-[1.02rem] leading-[1.6] text-muted">
                  Two layers, read from research toward later execution. Conceptual only.
                </figcaption>
                <div className="mt-6 border-t-2 border-ink pt-5">
                  <h4 className="font-editorial text-[1.45rem] font-light leading-snug">{zorra.layers[0].name}</h4>
                  <p className="mt-2 font-technical text-sm text-accent">{zorra.layers[0].stance}</p>
                  <ul className="mt-5 grid list-none gap-x-8 gap-y-2 p-0 sm:grid-cols-2">
                    {zorra.layers[0].steps.map((step) => (
                      <li key={step} className="border-t border-rule py-2 text-[1.02rem] leading-snug">
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="ml-4 h-10 border-l border-rule" aria-hidden="true" />
                <div className="border-t-2 border-ink pt-5">
                  <h4 className="font-editorial text-[1.45rem] font-light leading-snug">{zorra.layers[1].name}</h4>
                  <p className="mt-2 font-technical text-sm text-accent">{zorra.layers[1].stance}</p>
                  <p className="mt-3 max-w-[66ch] text-[1.02rem] leading-[1.65] text-muted">{zorra.layers[1].detail}</p>
                  <ul className="mt-5 grid list-none gap-x-8 gap-y-2 p-0 sm:grid-cols-2">
                    {zorra.layers[1].steps.map((step) => (
                      <li key={step} className="border-t border-rule py-2 text-[1.02rem] leading-snug">
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </figure>
            </div>

            <div className="mt-14 max-w-[66ch] space-y-5 text-[1.05rem] leading-[1.75]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">Market</h4>
              {zorra.market.map((paragraph) => (
                <p key={paragraph} className="text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">Founder role</h4>
              <p className="mt-5 text-[1.05rem] leading-[1.7]">{zorra.founderIntro}</p>
              <ul className="mt-4 list-none space-y-3 p-0 text-[1.05rem] leading-[1.65] text-muted">
                {zorra.founder.map((item) => (
                  <li key={item} className="border-t border-rule pt-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">Early discovery</h4>
              <p className="mt-5 text-[1.05rem] leading-[1.7] text-muted">{zorra.discoveryIntro}</p>
              <ul className="mt-4 list-none space-y-3 p-0 text-[1.05rem] leading-[1.65]">
                {zorra.discovery.map((item) => (
                  <li key={item} className="border-t border-rule pt-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">{zorra.mvp.title}</h4>
              {zorra.mvp.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-[1.05rem] leading-[1.75] text-muted">
                  {paragraph}
                </p>
              ))}
              <h4 className="mt-10 font-editorial text-[1.35rem] font-light leading-snug">{zorra.comparisonTitle}</h4>
              <dl className="mt-4 border-t border-rule">
                {zorra.comparison.map((row) => (
                  <div key={row.when} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                    <dt className="font-technical text-sm text-accent">{row.when}</dt>
                    <dd className="text-[1.02rem] leading-[1.65]">{row.detail}</dd>
                  </div>
                ))}
              </dl>
              <h4 className="mt-10 font-editorial text-[1.35rem] font-light leading-snug">{zorra.timelineTitle}</h4>
              <ol className="mt-4 list-none border-t border-rule p-0">
                {zorra.timeline.map((step) => (
                  <li key={step.when} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <p className="font-technical text-sm text-accent">{step.when}</p>
                    <p className="text-[1.02rem] leading-[1.65]">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">Long-term vision</h4>
              <p className="mt-5 text-[1.05rem] leading-[1.7] text-muted">{zorra.roadmapIntro}</p>
              <ul className="mt-4 list-none space-y-2 p-0 text-[1.05rem]">
                {zorra.roadmap.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.45rem] font-light leading-tight">{zorra.learningsTitle}</h4>
              <ul className="mt-5 list-none space-y-5 p-0 text-[1.05rem] leading-[1.7] text-muted">
                {zorra.learnings.map((item) => (
                  <li key={item} className="border-t border-rule pt-4">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </section>

        <Chapter id="research" title={researchIntro.title} lede={researchIntro.sub} wash featured>
          <ul className="mt-16 list-none space-y-12 p-0">
            {research.map((item) => (
              <li key={item.title} className="max-w-[68ch] border-t border-rule pt-8">
                <h3 className="font-editorial text-[clamp(1.7rem,3vw,2.2rem)] font-light leading-snug">
                  {item.title}
                </h3>
                <p className="mt-4 text-[1.08rem] leading-[1.75] text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter
          id="academic-writing"
          title={academicWritingIntro.title}
          lede={academicWritingIntro.sub}
          featured
        >
          <p className="mt-6 max-w-[66ch] text-[1.05rem] leading-[1.7]">{academicWritingIntro.documents}</p>
          <ul className="mt-16 list-none space-y-12 p-0">
            {academicWriting.map((item) => (
              <li key={item.title} className="max-w-[68ch] border-t border-rule pt-8">
                <h3 className="font-editorial text-[clamp(1.7rem,3vw,2.2rem)] font-light leading-snug">
                  {item.title}
                </h3>
                {item.course ? <p className="mt-3 font-technical text-sm text-muted">{item.course}</p> : null}
                <p className="mt-4 text-[1.08rem] leading-[1.75] text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter id="publications" title={publicationsIntro.title} lede={publicationsIntro.sub}>
          <ul className="mt-12 list-none space-y-8 p-0">
            {publications.map((item) => (
              <li key={item.title} className="max-w-[66ch] border-t border-rule pt-5">
                <h3 className="font-editorial text-[1.45rem] font-light leading-snug">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-accent underline decoration-1 underline-offset-[0.18em]"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                {item.year ? <p className="mt-2 font-technical text-sm text-muted">{item.year}</p> : null}
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter id="projects" title={projectsIntro.title} lede={projectsIntro.sub}>
          <div className="mt-12 space-y-16">
            {projects.map((project) => (
              <article
                key={project.title}
                className={`max-w-[68ch] border-t border-rule ${
                  project.title.startsWith("Capsim") ? "pt-10" : "pt-6"
                }`}
              >
                <p className="font-technical text-sm text-accent">{project.status}</p>
                <h3
                  className={`mt-3 font-editorial font-light leading-tight ${
                    project.title.startsWith("Capsim")
                      ? "text-[clamp(2rem,3.6vw,2.8rem)]"
                      : "text-[clamp(1.7rem,3vw,2.3rem)]"
                  }`}
                >
                  {project.title}
                </h3>
                <div className="mt-5 space-y-4 text-[1.05rem] leading-[1.75] text-muted">
                  {project.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {"documents" in project && project.documents ? (
                  <p className="mt-5 text-[1.02rem] leading-[1.6]">{project.documents}</p>
                ) : null}
              </article>
            ))}
          </div>
        </Chapter>

        <Chapter id="practice" title={practice.title} lede={practice.learning}>
          <dl className="mt-12 max-w-3xl">
            {practice.groups.map((group) => (
              <div key={group.name} className="grid gap-2 border-t border-rule py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="font-editorial text-[1.25rem] font-light">{group.name}</dt>
                <dd className="text-[1.05rem] leading-[1.65] text-muted">{group.items}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-16 font-editorial text-[clamp(2rem,4vw,2.8rem)] font-light leading-tight">
            {certificationsIntro.title}
          </h3>
          <p className="mt-4 max-w-[62ch] text-[1.05rem] leading-[1.7] text-muted">{certificationsIntro.sub}</p>
          <ul className="mt-10 grid list-none gap-x-12 gap-y-8 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((item) => (
              <li key={item.name} className="border-t border-rule pt-4">
                <p className="font-technical text-sm text-accent">{item.issuer}</p>
                <p className="mt-2 text-[1.05rem] leading-snug">{item.name}</p>
                <p className="mt-2 text-sm text-muted">{item.status}</p>
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter id="contact" title={contact.title} lede={contact.sub}>
          <ul className="mt-8 list-none space-y-3 p-0 text-[1.08rem]">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-accent underline decoration-1 underline-offset-[0.18em]"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                className="text-accent underline decoration-1 underline-offset-[0.18em]"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </Chapter>
      </main>

      <footer className="border-t border-rule">
        <p className="mx-auto max-w-6xl px-5 py-8 font-technical text-sm text-muted">{footer}</p>
      </footer>
    </>
  );
}
