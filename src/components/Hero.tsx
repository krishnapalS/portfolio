import { profile, socialLinks } from '../data/profile'
import { socialIcon } from '../lib/socialIcon'
import { DocumentIcon, PhoneIcon } from './Icons'

const bars = [18, 34, 52, 28, 64, 42, 76, 36, 58, 24, 70, 46, 32, 60, 22, 48, 66, 30, 54, 20]

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="hero-school">{profile.educationHighlight}</p>
          <p className="eyebrow">
            <span className="pulse" aria-hidden="true" />
            {profile.role} · {profile.location}
          </p>
          <h1 id="hero-name">{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <p className="hero-meta">
            {profile.location}
            <span aria-hidden="true"> · </span>
            {profile.yearsExperience} years
            <span aria-hidden="true"> · </span>
            Ex-Microsoft intern
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Projects
            </a>
            <a className="btn btn-ghost" href="#education">
              Education
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact
            </a>
            <a
              className="btn btn-ghost"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener"
            >
              <DocumentIcon className="icon" />
              Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <ul className="social-row">
            <li>
              <a href={profile.links.phone} aria-label={`Call ${profile.phoneDisplay}`}>
                <PhoneIcon className="icon" />
                <span>Call</span>
              </a>
            </li>
            {socialLinks.map((link) => {
              const Icon = socialIcon(link.label)
              return (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer noopener">
                    <Icon className="icon" />
                    <span>{link.label}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <aside className="hero-panel" aria-label="Current focus">
          <p className="panel-kicker">Now</p>
          <p className="panel-title">{profile.availability}</p>
          <div className="wave" aria-hidden="true">
            {bars.map((height, index) => (
              <span
                key={index}
                style={{
                  height: `${height}%`,
                  animationDelay: `${index * 70}ms`,
                }}
              />
            ))}
          </div>
          <ul className="panel-list">
            <li>
              <span>Current</span>
              JioMemo · on-prem meeting companion
            </li>
            <li>
              <span>Voice</span>
              Indic Voice Stack · 12+ Indic languages
            </li>
            <li>
              <span>Earlier</span>
              JioSign · JioVCIP
            </li>
          </ul>
          <p className="panel-foot">JioMemo was showcased at India Mobile Congress 2026</p>
        </aside>
      </div>
    </section>
  )
}
