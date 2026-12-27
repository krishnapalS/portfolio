import { profile, socialLinks } from '../data/profile'
import { ArrowIcon, MailIcon, PhoneIcon, WhatsAppIcon } from './Icons'
import { socialIcon } from '../lib/socialIcon'
import { Reveal } from './Reveal'

export function About() {
  const { about } = profile
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 id="about-title">{about.title}</h2>
          <div className="prose">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="chip-row" aria-label="Interests">
            {about.interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title">Where the work happens.</h2>
        </Reveal>
        <ol className="timeline">
          {profile.experience.map((item, index) => (
            <li key={`${item.org}-${item.role}`}>
              <Reveal delayMs={index * 80}>
                <article className="card timeline-card">
                  <div className="timeline-top">
                    <p className="card-kicker">{item.period ?? 'Previously'}</p>
                    {item.location ? <p className="muted">{item.location}</p> : null}
                  </div>
                  <h3>
                    {item.role}
                    <span> · {item.org}</span>
                  </h3>
                  <p>{item.summary}</p>
                  {item.highlights.length > 0 ? (
                    <ul>
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Projects() {
  const products = profile.projects.filter((project) => project.kind === 'product')
  const openSource = profile.projects.filter((project) => project.kind === 'opensource')

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{profile.projectsIntro.eyebrow}</p>
          <h2 id="projects-title">{profile.projectsIntro.title}</h2>
          <p className="lead">{profile.projectsIntro.lead}</p>
        </Reveal>

        <div className="project-grid">
          {products.map((project, index) => (
            <Reveal key={project.name} delayMs={index * 60}>
              <article className="card project-card featured">
                <p className="card-kicker">{project.note}</p>
                <h3>
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noreferrer noopener">
                      {project.name}
                      <ArrowIcon className="icon" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p>{project.summary}</p>
                <ul className="chip-row compact">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="subhead">Selected public repositories</h3>
        </Reveal>
        <div className="project-grid">
          {openSource.map((project, index) => (
            <Reveal key={project.name} delayMs={index * 50}>
              <article className="card project-card">
                <p className="card-kicker">GitHub</p>
                <h4>
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noreferrer noopener">
                      {project.name}
                      <ArrowIcon className="icon" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    project.name
                  )}
                </h4>
                <p>{project.summary}</p>
                <ul className="chip-row compact">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Education</p>
          <h2 id="education-title">IIT Dhanbad</h2>
        </Reveal>
        {profile.education.map((item) => (
          <Reveal key={item.school}>
            <article className="card education-card">
              <p className="card-kicker">{item.period}</p>
              <h3>{item.credential}</h3>
              <p>{item.school}</p>
              {item.detail ? <p>{item.detail}</p> : null}
              {item.note ? <p className="education-note">{item.note}</p> : null}
            </article>
          </Reveal>
        ))}
        <Reveal>
          <ul className="chip-row" aria-label="Certifications">
            {profile.certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function Achievements() {
  return (
    <section className="section" id="achievements" aria-labelledby="achievements-title">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{profile.achievementsIntro.eyebrow}</p>
          <h2 id="achievements-title">{profile.achievementsIntro.title}</h2>
        </Reveal>
        <ul className="achievement-grid">
          {profile.achievements.map((item, index) => (
            <li key={item.title}>
              <Reveal delayMs={index * 40}>
                <article className="card achievement-card">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{profile.skillsIntro.eyebrow}</p>
          <h2 id="skills-title">{profile.skillsIntro.title}</h2>
          <p className="lead">{profile.skillsIntro.lead}</p>
        </Reveal>
        <div className="skill-grid">
          {profile.skills.map((group, index) => (
            <Reveal key={group.label} delayMs={index * 70}>
              <article className="card skill-card">
                <h3>{group.label}</h3>
                <ul className="chip-row">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <Reveal>
          <div className="contact-panel">
            <p className="eyebrow">{profile.contact.eyebrow}</p>
            <h2 id="contact-title">{profile.contact.title}</h2>
            <p className="lead">{profile.contact.lead}</p>
            <a className="phone-call" href={profile.links.phone}>
              <PhoneIcon className="icon" />
              <span>{profile.phoneDisplay}</span>
            </a>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                Email
              </a>
              <a
                className="btn btn-ghost"
                href={profile.links.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
              >
                WhatsApp chat
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <ul className="contact-links">
              <li>
                <a href={profile.links.phone}>
                  <PhoneIcon className="icon" />
                  <span>
                    <strong>{profile.phoneDisplay}</strong>
                    <em>Call me</em>
                  </span>
                  <ArrowIcon className="icon" />
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>
                  <MailIcon className="icon" />
                  <span>
                    <strong>Email</strong>
                    <em>{profile.email}</em>
                  </span>
                  <ArrowIcon className="icon" />
                </a>
              </li>
              <li>
                <a href={profile.links.whatsapp} target="_blank" rel="noreferrer noopener">
                  <WhatsAppIcon className="icon" />
                  <span>
                    <strong>WhatsApp</strong>
                    <em>wa.me/919102791121</em>
                  </span>
                  <ArrowIcon className="icon" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              {socialLinks.map((link) => {
                const Icon = socialIcon(link.label)
                return (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noreferrer noopener">
                      <Icon className="icon" />
                      <span>
                        <strong>{link.label}</strong>
                        <em>{link.href.replace(/^https?:\/\//, '')}</em>
                      </span>
                      <ArrowIcon className="icon" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                )
              })}
              {profile.resumeUrl ? (
                <li>
                  <a href={profile.resumeUrl} target="_blank" rel="noreferrer noopener">
                    <span>
                      <strong>Resume</strong>
                      <em>Open resume</em>
                    </span>
                    <ArrowIcon className="icon" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>
          {profile.name} · {profile.location}
        </p>
        <p className="muted">{profile.footerNote}</p>
      </div>
    </footer>
  )
}
