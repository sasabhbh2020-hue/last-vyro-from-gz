import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './public' }))

const PROJECTS = [
  {
    name: 'GlobeVisa Online',
    category: 'Travel & Visa Platform',
    url: 'https://globevisa-egy.lovable.app',
    qr: '/static/images/qr-globevisa-egy.png',
  },
  {
    name: 'Shawarma Hot',
    category: 'Restaurant Website',
    url: 'https://shawarma-hot.lovable.app',
    qr: '/static/images/qr-shawarma-hot.png',
  },
  {
    name: 'Fashion Bag Studio',
    category: 'E-commerce Website',
    url: 'https://fashion-bag-studio.lovable.app',
    qr: '/static/images/qr-fashion-bag-studio.png',
  },
  {
    name: 'Mazaq Hot',
    category: 'Restaurant Ordering Platform',
    url: 'https://mazaq-hotttt.lovable.app/',
    qr: '/static/images/qr-mazaq-hotttt.png',
  },
]

app.get('/', (c) => {
  const projectCards = PROJECTS.map(
    (p) => `
      <article class="work-card reveal" data-url="${p.url}" role="link" tabindex="0" aria-label="Open ${p.name} project">
        <div class="work-card-qr-wrap">
          <img src="${p.qr}" alt="QR code to visit ${p.name}" class="work-card-qr" loading="lazy" width="220" height="220" />
          <span class="scan-label"><i class="fa-solid fa-qrcode"></i> SCAN TO VISIT</span>
        </div>
        <div class="work-card-info">
          <span class="work-card-category">${p.category}</span>
          <h3 class="work-card-name">${p.name}</h3>
          <a class="work-card-link" href="${p.url}" target="_blank" rel="noopener noreferrer">
            View Project <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </article>`
  ).join('\n')

  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VYRO Development — Premium Web &amp; Digital Studio</title>
  <meta name="description" content="VYRO Development builds premium websites, e-commerce and digital systems that turn ideas into real products. View our work and start a project today." />
  <meta name="keywords" content="VYRO Development, web development, e-commerce, UI/UX design, digital agency, digital systems" />
  <meta property="og:title" content="VYRO Development — We Build Digital Experiences" />
  <meta property="og:description" content="Websites, e-commerce and digital systems built to turn ideas into real products." />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="/static/images/logo.png" />
  <meta name="theme-color" content="#0a0a0a" />
  <link rel="icon" href="/static/images/logo.png" type="image/png" />
  <link rel="preload" as="image" href="/static/images/hero-bg.jpg" />
  <link rel="preconnect" href="https://cdn.jsdelivr.net" />
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
  <link href="/static/style.css" rel="stylesheet" />
</head>
<body>
  <div class="noise-overlay" aria-hidden="true"></div>
  <div class="cursor-glow" aria-hidden="true"></div>

  <header class="site-header" id="site-header">
    <div class="header-inner">
      <a href="#top" class="brand" aria-label="VYRO Development home">
        <img src="/static/images/logo.png" alt="VYRO Development logo" class="brand-logo" />
        <span class="brand-name">VYRO<span class="brand-accent">DEV</span></span>
      </a>
      <nav class="main-nav" id="main-nav" aria-label="Primary">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#process">Process</a>
        <a href="#why">Why Vyro</a>
        <a href="#about">About</a>
        <a href="#connect">Connect</a>
        <a href="#contact" class="nav-cta">Start a Project</a>
      </nav>
      <button class="nav-toggle" id="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

  <main id="top">
    <!-- HERO -->
    <section class="hero" id="hero">
      <div class="hero-bg">
        <img src="/static/images/hero-bg.jpg" alt="" class="hero-bg-img" />
        <div class="hero-overlay"></div>
        <div class="hero-glow"></div>
      </div>

      <div class="hero-content">
        <div class="logo-3d-stage" aria-hidden="true">
          <div class="logo-3d-spin">
            <img src="/static/images/logo.png" alt="VYRO Development 3D logo" class="logo-3d-img" />
          </div>
          <div class="logo-3d-ring"></div>
        </div>

        <p class="hero-eyebrow">VYRO DEVELOPMENT</p>
        <h1 class="hero-title">WE BUILD DIGITAL<br /><span>EXPERIENCES.</span></h1>
        <p class="hero-text">
          Websites, e-commerce and digital systems built to turn ideas into real products.
        </p>
        <div class="hero-actions">
          <a href="#work" class="btn btn-primary">VIEW OUR WORK</a>
          <a href="#contact" class="btn btn-outline">START A PROJECT</a>
        </div>
      </div>

      <div class="scroll-indicator" aria-hidden="true">
        <span></span>
        <p>SCROLL</p>
      </div>
    </section>

    <!-- SELECTED WORK -->
    <section class="section work-section" id="work">
      <div class="section-inner">
        <p class="section-eyebrow reveal">SELECTED WORK</p>
        <h2 class="section-title reveal">Projects we've brought to life.</h2>
        <div class="work-grid">
          ${projectCards}
        </div>
      </div>
    </section>

    <!-- WHY VYRO -->
    <section class="section why-section" id="why">
      <div class="section-inner">
        <p class="section-eyebrow reveal">WHY VYRO?</p>
        <h2 class="section-title reveal">We turn ideas into modern digital experiences.</h2>
        <p class="section-lead reveal">
          VYRO DEVELOPMENT focuses on clean design, smooth user experiences, powerful functionality,
          and websites built around real business goals.
        </p>
        <div class="why-grid">
          <div class="why-card reveal">
            <div class="why-icon"><i class="fa-solid fa-lightbulb"></i></div>
            <h3>CREATIVE</h3>
            <p>Unique and modern designs that make brands stand out.</p>
          </div>
          <div class="why-card reveal">
            <div class="why-icon"><i class="fa-solid fa-bolt"></i></div>
            <h3>FUNCTIONAL</h3>
            <p>Websites built to be fast, responsive, and easy to use.</p>
          </div>
          <div class="why-card reveal">
            <div class="why-icon"><i class="fa-solid fa-chart-line"></i></div>
            <h3>BUSINESS&#8209;FOCUSED</h3>
            <p>We build digital solutions designed to help businesses grow.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section class="section services-section" id="services">
      <div class="section-inner">
        <p class="section-eyebrow reveal">SERVICES</p>
        <h2 class="section-title reveal">What we do.</h2>
        <div class="services-grid">
          <div class="service-card reveal">
            <div class="service-icon"><i class="fa-solid fa-code"></i></div>
            <h3>Web Development</h3>
          </div>
          <div class="service-card reveal">
            <div class="service-icon"><i class="fa-solid fa-cart-shopping"></i></div>
            <h3>E-Commerce</h3>
          </div>
          <div class="service-card reveal">
            <div class="service-icon"><i class="fa-solid fa-pen-ruler"></i></div>
            <h3>UI/UX Design</h3>
          </div>
          <div class="service-card reveal">
            <div class="service-icon"><i class="fa-solid fa-server"></i></div>
            <h3>Digital Systems</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- PROCESS -->
    <section class="section process-section" id="process">
      <div class="section-inner">
        <p class="section-eyebrow reveal">PROCESS</p>
        <h2 class="section-title reveal">How we work.</h2>
        <div class="process-track">
          <div class="process-step reveal">
            <span class="process-num">01</span>
            <h3>DISCOVER</h3>
          </div>
          <div class="process-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right-long"></i></div>
          <div class="process-step reveal">
            <span class="process-num">02</span>
            <h3>DESIGN</h3>
          </div>
          <div class="process-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right-long"></i></div>
          <div class="process-step reveal">
            <span class="process-num">03</span>
            <h3>BUILD</h3>
          </div>
          <div class="process-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right-long"></i></div>
          <div class="process-step reveal">
            <span class="process-num">04</span>
            <h3>LAUNCH</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- ABOUT -->
    <section class="section about-section" id="about">
      <div class="section-inner about-inner">
        <p class="section-eyebrow reveal">ABOUT VYRO</p>
        <h2 class="about-text reveal">
          VYRO Development creates modern websites and digital experiences for businesses
          that want to stand out online.
        </h2>
      </div>
    </section>

    <!-- CONNECT -->
    <section class="section connect-section" id="connect">
      <div class="section-inner">
        <p class="section-eyebrow reveal">CONNECT WITH VYRO</p>
        <h2 class="section-title reveal">LET'S CONNECT</h2>
        <div class="connect-grid">
          <a class="connect-card reveal" href="https://www.tiktok.com/@vyro.development" target="_blank" rel="noopener noreferrer">
            <div class="connect-icon"><i class="fa-brands fa-tiktok"></i></div>
            <h3>TikTok</h3>
            <p>@vyro.development</p>
          </a>
          <a class="connect-card reveal" href="https://www.instagram.com/vyro_71/" target="_blank" rel="noopener noreferrer">
            <div class="connect-icon"><i class="fa-brands fa-instagram"></i></div>
            <h3>Instagram</h3>
            <p>@vyro_71</p>
          </a>
          <a class="connect-card reveal" href="https://wa.me/201033623827" target="_blank" rel="noopener noreferrer">
            <div class="connect-icon"><i class="fa-brands fa-whatsapp"></i></div>
            <h3>WhatsApp</h3>
            <p>+20 103 362 3827</p>
          </a>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section class="section contact-section" id="contact">
      <div class="section-inner contact-inner">
        <h2 class="contact-title reveal">HAVE A PROJECT<br />IN MIND?</h2>
        <p class="contact-sub reveal">LET'S BUILD IT.</p>
        <div class="contact-actions reveal">
          <a href="https://wa.me/201033623827" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            <i class="fa-brands fa-whatsapp"></i> WhatsApp
          </a>
          <a href="mailto:hello@vyro.dev" class="btn btn-outline">
            <i class="fa-solid fa-envelope"></i> Email Us
          </a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <img src="/static/images/logo.png" alt="VYRO Development logo" class="footer-logo" />
        <span>VYRO DEVELOPMENT</span>
      </div>
      <p class="footer-copy">&copy; ${new Date().getFullYear()} VYRO Development. All rights reserved.</p>
    </div>
  </footer>

  <script src="/static/app.js"></script>
</body>
</html>`)
})

export default app
