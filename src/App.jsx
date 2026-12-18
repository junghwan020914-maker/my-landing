import { useEffect, useState } from 'react'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.style.colorScheme = theme
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={content.brand}>
            <span className="brand-mark" aria-hidden="true">✦</span>
            <span>{content.brand}</span>
          </a>
          <nav aria-label={content.navigation.label}>
            {content.navigation.links.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? content.theme.switchToDark : content.theme.switchToLight}
          >
            <span className="theme-toggle-icon" aria-hidden="true">
              {theme === 'light' ? '☾' : '☀'}
            </span>
            <span>
              {theme === 'light' ? content.theme.switchToDark : content.theme.switchToLight}
            </span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="eyebrow">{content.hero.eyebrow}</p>
              <h1>{content.hero.title}</h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="button button-primary" href="#waitlist">
                {content.hero.action}
                <span aria-hidden="true">↗</span>
              </a>
              <p className="hero-note">
                <span aria-hidden="true">✳</span>
                {content.hero.note}
              </p>
            </div>

            <div className="hero-art" role="img" aria-label={content.hero.visualLabel}>
              <div className="art-sun" />
              <div className="art-cloud art-cloud-one" />
              <div className="art-cloud art-cloud-two" />
              <div className="art-hill art-hill-back" />
              <div className="art-hill art-hill-front" />
              <div className="art-route">
                <span className="route-point route-point-start" />
                <span className="route-point route-point-end">✦</span>
              </div>
              <div className="destination-card">
                <span className="destination-pin" aria-hidden="true">⌖</span>
                <span>
                  <small>{content.hero.destination}</small>
                  <strong>{content.hero.destinationName}</strong>
                </span>
              </div>
              <div className="route-chip">
                <span aria-hidden="true">✈</span>
                {content.hero.routeLabel}
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#problem" aria-label={content.problem.eyebrow}>
            <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="content-section problem-section" id="problem">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.problem.eyebrow}
              title={content.problem.title}
              description={content.problem.description}
            />
            <div className="card-grid problem-grid">
              {content.problem.items.map((item, index) => (
                <article className="info-card problem-card" key={item.title}>
                  <span className="card-number">0{index + 1}</span>
                  <span className="card-icon" aria-hidden="true">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section steps-section" id="how-it-works">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.howItWorks.eyebrow}
              title={content.howItWorks.title}
            />
            <div className="steps-grid">
              {content.howItWorks.steps.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <div className="step-icon-wrap">
                    <span className="step-icon" aria-hidden="true">{step.icon}</span>
                    <span className="step-number">0{index + 1}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section feature-section" id="features">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.features.eyebrow}
              title={content.features.title}
            />
            <div className="card-grid feature-grid">
              {content.features.items.map((item) => (
                <article className="info-card feature-card" key={item.title}>
                  <span className="feature-icon" aria-hidden="true">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section faq-section" id="faq">
          <div className="faq-layout page-width">
            <SectionHeading
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
              centered={false}
            />
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />

        <section className="closing-section" id="closing">
          <div className="closing-decoration closing-decoration-one" />
          <div className="closing-decoration closing-decoration-two" />
          <div className="closing-inner page-width">
            <p className="eyebrow">{content.closing.eyebrow}</p>
            <h2>{content.closing.title}</h2>
            <p>{content.closing.description}</p>
            <a className="button button-light" href="#waitlist">
              {content.closing.action}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark" aria-hidden="true">✦</span>
            <span>{content.brand}</span>
          </a>
          <p>{content.footer.note}</p>
          <small>{content.footer.copyright}</small>
        </div>
      </footer>
    </>
  )
}

export default App
