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

function Chapter({
  id,
  title,
  lede,
  children,
}: {
  id: string;
  title: string;
  lede?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-rule">
      <div className="mx-auto max-w-[40rem] px-6 py-14">
        <h2 className="font-editorial text-[1.75rem] font-normal leading-snug tracking-[-0.02em]">
          {title}
        </h2>
        {lede ? (
          <p className="mt-5 text-[1.05rem] leading-[1.7] text-muted">{lede}</p>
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
      <header>
        <nav aria-label="Primary" className="mx-auto max-w-[40rem] px-6 pb-2 pt-12">
          <ul className="flex list-none flex-wrap justify-center gap-x-6 gap-y-2 p-0 text-[0.98rem] text-ink">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-ink no-underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        <section aria-labelledby="hero-heading">
          <div className="mx-auto max-w-[40rem] px-6 pb-12 pt-16">
            <p className="text-[0.95rem] leading-snug text-muted">{site.name}</p>
            <h1
              id="hero-heading"
              className="mt-4 max-w-[14ch] font-editorial text-[clamp(2.7rem,8vw,3.75rem)] font-normal leading-[1.12] tracking-[-0.03em]"
            >
              <span className="marker">{hero.title}</span>
            </h1>
            <p className="mt-8 text-[1.08rem] leading-[1.7] text-muted">{hero.lede}</p>
            <p className="mt-4 text-[1.05rem] leading-[1.7] text-muted">{hero.support}</p>
            <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[1.05rem]">
              <a href={hero.primary.href} className="text-ink underline decoration-1 underline-offset-[0.18em]">
                {hero.primary.label}
              </a>
              <a href={hero.secondary.href} className="text-ink underline decoration-1 underline-offset-[0.18em]">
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

        <section id="zorra" className="border-t border-rule">
          <div className="mx-auto max-w-[40rem] px-6 py-14">
            <h2 className="font-editorial text-[1.75rem] font-normal leading-snug tracking-[-0.02em]">
              {zorra.parent}
            </h2>
            <p className="mt-4 font-editorial text-[1.35rem] font-normal leading-snug">
              {zorra.parentTagline}
            </p>
            <p className="mt-3 font-editorial text-[1.15rem] italic leading-snug text-muted">
              {zorra.brandLine}
            </p>
            <dl className="mt-12 max-w-3xl border-t border-rule">
              {zorra.companyFacts.map((fact) => (
                <div key={fact.label} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="text-[0.95rem] text-muted">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 max-w-[66ch] space-y-5 text-[1.08rem] leading-[1.75]">
              {zorra.company.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 id="cognia" className="mt-16 font-editorial text-[1.6rem] font-normal leading-snug tracking-[-0.02em]">
              {zorra.product}
            </h3>
            <p className="mt-3 font-editorial text-[1.25rem] font-normal leading-snug">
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
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">The problem</h4>
              {zorra.problem.map((paragraph) => (
                <p key={paragraph} className="text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14 max-w-[66ch] space-y-5 text-[1.05rem] leading-[1.75]">
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">{zorra.whyTitle}</h4>
              {zorra.why.map((paragraph) => (
                <p key={paragraph} className="text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">Intellectual foundation</h4>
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
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">{zorra.capabilitiesTitle}</h4>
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
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">Architecture</h4>
              <p className="mt-5 max-w-[66ch] text-[1.05rem] leading-[1.75] text-muted">{zorra.architectureNote}</p>
              <figure className="mt-8 max-w-3xl">
                <figcaption className="max-w-[66ch] text-[1.02rem] leading-[1.6] text-muted">
                  Two layers, read from research toward later execution. Conceptual only.
                </figcaption>
                <div className="mt-6 border-t border-rule pt-5">
                  <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">{zorra.layers[0].name}</h4>
                  <p className="mt-2 text-[0.95rem] text-muted">{zorra.layers[0].stance}</p>
                  <ul className="mt-5 grid list-none gap-x-8 gap-y-2 p-0 sm:grid-cols-2">
                    {zorra.layers[0].steps.map((step) => (
                      <li key={step} className="border-t border-rule py-2 text-[1.02rem] leading-snug">
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="ml-4 h-10 border-l border-rule" aria-hidden="true" />
                <div className="border-t border-rule pt-5">
                  <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">{zorra.layers[1].name}</h4>
                  <p className="mt-2 text-[0.95rem] text-muted">{zorra.layers[1].stance}</p>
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
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">Market</h4>
              {zorra.market.map((paragraph) => (
                <p key={paragraph} className="text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">Founder role</h4>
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
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">Early discovery</h4>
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
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">{zorra.mvp.title}</h4>
              {zorra.mvp.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-[1.05rem] leading-[1.75] text-muted">
                  {paragraph}
                </p>
              ))}
              <h4 className="mt-10 font-editorial text-[1.15rem] font-normal leading-snug">{zorra.comparisonTitle}</h4>
              <dl className="mt-4 border-t border-rule">
                {zorra.comparison.map((row) => (
                  <div key={row.when} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                    <dt className="text-[0.95rem] text-muted">{row.when}</dt>
                    <dd className="text-[1.02rem] leading-[1.65]">{row.detail}</dd>
                  </div>
                ))}
              </dl>
              <h4 className="mt-10 font-editorial text-[1.15rem] font-normal leading-snug">{zorra.timelineTitle}</h4>
              <ol className="mt-4 list-none border-t border-rule p-0">
                {zorra.timeline.map((step) => (
                  <li key={step.when} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <p className="text-[0.95rem] text-muted">{step.when}</p>
                    <p className="text-[1.02rem] leading-[1.65]">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">Long-term vision</h4>
              <p className="mt-5 text-[1.05rem] leading-[1.7] text-muted">{zorra.roadmapIntro}</p>
              <ul className="mt-4 list-none space-y-2 p-0 text-[1.05rem]">
                {zorra.roadmap.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-14 max-w-[66ch]">
              <h4 className="font-editorial text-[1.2rem] font-normal leading-snug">{zorra.learningsTitle}</h4>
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

        <Chapter id="research" title={researchIntro.title} lede={researchIntro.sub}>
          <ul className="mt-16 list-none space-y-12 p-0">
            {research.map((item) => (
              <li key={item.title} className="max-w-[68ch] border-t border-rule pt-8">
                <h3 className="font-editorial text-[1.25rem] font-normal leading-snug">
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
        >
          <p className="mt-6 max-w-[66ch] text-[1.05rem] leading-[1.7]">{academicWritingIntro.documents}</p>
          <ul className="mt-16 list-none space-y-12 p-0">
            {academicWriting.map((item) => (
              <li key={item.title} className="max-w-[68ch] border-t border-rule pt-8">
                <h3 className="font-editorial text-[1.25rem] font-normal leading-snug">
                  {item.title}
                </h3>
                {item.course ? <p className="mt-3 text-[0.95rem] text-muted">{item.course}</p> : null}
                <p className="mt-4 text-[1.08rem] leading-[1.75] text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter id="publications" title={publicationsIntro.title} lede={publicationsIntro.sub}>
          <ul className="mt-12 list-none space-y-8 p-0">
            {publications.map((item) => (
              <li key={item.title} className="max-w-[66ch] border-t border-rule pt-5">
                <h3 className="font-editorial text-[1.2rem] font-normal leading-snug">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-ink underline decoration-1 underline-offset-[0.18em]"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                {item.year ? <p className="mt-2 text-[0.95rem] text-muted">{item.year}</p> : null}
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
                <p className="text-[0.95rem] text-muted">{project.status}</p>
                <h3
                  className={`mt-3 font-editorial font-normal leading-snug ${
                    project.title.startsWith("Capsim") ? "text-[1.45rem]" : "text-[1.25rem]"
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
                <dt className="font-editorial text-[1.15rem] font-normal">{group.name}</dt>
                <dd className="text-[1.05rem] leading-[1.65] text-muted">{group.items}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-14 font-editorial text-[1.5rem] font-normal leading-snug">
            {certificationsIntro.title}
          </h3>
          <p className="mt-4 max-w-[62ch] text-[1.05rem] leading-[1.7] text-muted">{certificationsIntro.sub}</p>
          <ul className="mt-8 list-none space-y-6 p-0">
            {certifications.map((item) => (
              <li key={item.name} className="border-t border-rule pt-4">
                <p className="text-[0.95rem] text-muted">{item.issuer}</p>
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
                className="text-ink underline decoration-1 underline-offset-[0.18em]"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                className="text-ink underline decoration-1 underline-offset-[0.18em]"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </Chapter>
      </main>

      <footer className="border-t border-rule">
        <p className="mx-auto max-w-[40rem] px-6 py-10 text-[0.95rem] text-muted">{footer}</p>
      </footer>
    </>
  );
}
