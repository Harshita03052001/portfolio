import {
  about,
  footer,
  hero,
  nav,
  projects,
  research,
  site,
  skills,
  writing,
  writingIntro,
  zorra,
} from "@/content";

export default function Page() {
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <div className="mx-auto w-[min(58ch,calc(100%-2.5rem))] pb-20 pt-8 sm:pt-12">
        <header>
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
        </header>

        <main>
          <section aria-labelledby="hero-heading" className="pt-14 sm:pt-20">
            <p className="m-0 font-technical text-[0.95rem] text-muted">
              {hero.name}
            </p>
            <h1
              id="hero-heading"
              className="m-0 mt-4 text-[clamp(2.15rem,6.2vw,3.45rem)] font-normal leading-[1.2] tracking-[-0.02em]"
            >
              {hero.before}
              <span className="mark bg-highlight px-[0.14em] text-mark">
                {hero.highlight}
              </span>
              {hero.after}
            </h1>
            <p className="m-0 mt-6 max-w-[62ch] text-[1.125rem] leading-[1.6] text-muted">
              {hero.sub}
            </p>
          </section>

          <section id="about" className="mt-14 border-t border-rule pt-10">
            <h2 className="m-0 text-[1.7rem] font-medium leading-tight">About</h2>
            <p className="m-0 mt-4 text-[1.125rem] leading-[1.65]">{about}</p>
          </section>

          <section id="zorra" className="mt-14 border-t border-rule pt-10">
            <h2 className="m-0 text-[1.7rem] font-medium leading-tight">ZORRA</h2>
            <p className="m-0 mt-4 text-[1.125rem] leading-[1.65]">{zorra}</p>
          </section>

          <section id="research" className="mt-14 border-t border-rule pt-10">
            <h2 className="m-0 text-[1.7rem] font-medium leading-tight">
              Research
            </h2>
            <ul className="m-0 mt-6 list-none space-y-6 p-0">
              {research.map((item) => (
                <li key={item.title}>
                  <h3 className="m-0 text-[1.15rem] font-medium leading-snug">
                    {item.title}
                  </h3>
                  <p className="m-0 mt-1 text-[1.05rem] leading-[1.55] text-muted">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section id="writing" className="mt-14 border-t border-rule pt-10">
            <h2 className="m-0 text-[1.7rem] font-medium leading-tight">
              Writing
            </h2>
            <p className="m-0 mt-4 text-[1.05rem] leading-[1.55] text-muted">
              {writingIntro}
            </p>
            <ul className="m-0 mt-6 list-none space-y-5 p-0">
              {writing.map((item) => (
                <li key={item.title} className="text-[1.05rem] leading-[1.5]">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-accent underline decoration-1 underline-offset-[0.18em]"
                    >
                      {item.title}
                    </a>
                  ) : (
                    <span>{item.title}</span>
                  )}
                  <span className="font-technical text-muted"> {item.year}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="projects" className="mt-14 border-t border-rule pt-10">
            <h2 className="m-0 text-[1.7rem] font-medium leading-tight">
              Projects
            </h2>
            <ul className="m-0 mt-6 list-none space-y-6 p-0">
              {projects.map((item) => (
                <li key={item.title}>
                  <h3 className="m-0 text-[1.15rem] font-medium leading-snug">
                    {item.title}
                  </h3>
                  <p className="m-0 mt-1 text-[1.05rem] leading-[1.55] text-muted">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section id="skills" className="mt-14 border-t border-rule pt-10">
            <h2 className="m-0 text-[1.7rem] font-medium leading-tight">
              Skills and tools
            </h2>
            <ul className="m-0 mt-6 list-none space-y-6 p-0">
              {skills.map((item) => (
                <li key={item.title}>
                  <h3 className="m-0 text-[1.15rem] font-medium leading-snug">
                    {item.title}
                  </h3>
                  <p className="m-0 mt-1 text-[1.05rem] leading-[1.55] text-muted">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section id="contact" className="mt-14 border-t border-rule pt-10">
            <h2 className="m-0 text-[1.7rem] font-medium leading-tight">
              Contact
            </h2>
            <ul className="m-0 mt-5 list-none space-y-3 p-0 text-[1.05rem]">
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
          </section>
        </main>

        <footer className="mt-14 border-t border-rule pt-8">
          <p className="m-0 font-technical text-[0.95rem] text-muted">{footer}</p>
        </footer>
      </div>
    </>
  );
}
