import { icon } from './icons.mjs'
import { terrain } from './terrain.mjs'

const lines = heading => heading.join('<br>')
const brand = '<a class="brand" href="#top"><img src="/mark.svg" width="35" height="27" alt="">AsNumeric</a>'
const label = text => `<span class="eyebrow">${text}</span>`

function modulePanel(item, index, caption) {
  return `<article class="module">
    ${label('Module ' + (index ? 'B' : 'A'))}
    <h3>${item.heading}</h3>
    <p>${item.body}</p>
    <p class="scope">${item.scope}</p>
    <div class="examples">
      <div class="controls" hidden>
        ${item.examples.map(([name], i) => `<button type="button" aria-pressed="${i===0}">${name}</button>`).join('')}
      </div>
      <div aria-live="polite">
        ${item.examples.map(([,meta,prompt], i) => `<div class="example" ${i ? 'hidden' : ''}>
          <span>${caption} · ${meta}</span>
          <p lang="${index ? ['ko','en','zh-Hans'][i] : 'ko'}">“${prompt}”</p>
        </div>`).join('')}
      </div>
    </div>
  </article>`
}

export function page(t, site, lang, seo) {
  const {hero, problem, technology, solutions, research, about, footer} = t
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${t.title}</title>
  <meta name="description" content="${t.description}">
  <meta property="og:title" content="${t.title}">
  <meta property="og:description" content="${t.description}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="AsNumeric">
  <meta name="twitter:card" content="summary_large_image">
  ${seo}
  <link rel="icon" type="image/svg+xml" href="/mark.svg">
  <link rel="preload" href="/numeric.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css">
  <script src="/ui.js" defer></script>
</head>
<body id="top">
  <a class="skip" href="#content">${t.skip}</a>
  <header>
    <div class="wrap bar">
      ${brand}
      <button class="toggle" hidden aria-label="${t.menu}" aria-expanded="false" aria-controls="navigation">${icon('menu')}${icon('close')}</button>
      <nav id="navigation" aria-label="${t.menu}">
        ${t.nav.map(name => `<a href="#${name.toLowerCase()}">${name}</a>`).join('')}
      </nav>
      <a class="contact-link" href="#contact">${t.contact} ${icon('external')}</a>
    </div>
  </header>
  <main id="content">
    <section class="wrap grid hero" aria-labelledby="headline">
      <div class="intro">
        ${label('AI Visibility &amp; GEO')}
        <h1 id="headline">${lines(hero.heading)}</h1>
        <p>${hero.body}</p>
        <div class="actions">
          <a class="button main" href="#solutions">${hero.primary}${icon('right')}</a>
          <a class="button" href="#technology">${hero.secondary}${icon('right')}</a>
        </div>
      </div>
      <figure>
        <div role="img" aria-label="${hero.alt}">${terrain(hero.labels)}</div>
        <figcaption>
          <button class="motion-toggle" type="button" hidden aria-label="${hero.pause}" data-pause="${hero.pause}" data-play="${hero.play}">
            ${icon('pause')}${icon('play')}
          </button>
          ${hero.sample}
        </figcaption>
      </figure>
    </section>
    <section class="muted">
      <div class="wrap grid split">
        <div>${label('Problem')}<h2>${lines(problem.heading)}</h2></div>
        <div>
          <p>${problem.body}</p>
          <blockquote>
            <span>${problem.caption}</span>“${problem.prompt}”
            <span>${problem.response} · ${hero.sample}</span>“${problem.answer}”
          </blockquote>
        </div>
      </div>
    </section>
    <section id="technology" class="wrap">
      ${label('Technology')}
      <h2>${technology.heading}</h2>
      <p class="lead">${technology.body}</p>
      <ol class="flow">
        ${technology.flow.map((step,i) => `<li>${icon(['question','response','sources','analyze','improve'][i])}${step}</li>`).join('')}
      </ol>
      <div class="grid pair">${technology.modules.map((item,i) => modulePanel(item,i,technology.caption)).join('')}</div>
      <p class="note">${technology.note}</p>
    </section>
    <section id="solutions" class="muted">
      <div class="wrap">
        ${label('Solutions')}
        <h2>${solutions.heading}</h2>
        <div class="grid pair offers">
          ${solutions.offers.map(offer => `<article>
            <h3>${offer.name}</h3>
            <p>${offer.body}</p>
            <ul>${offer.features.map(feature => `<li>${icon('check')}${feature}</li>`).join('')}</ul>
          </article>`).join('')}
        </div>
        <div class="monitor">
          <h3>Monitor <small>In development</small></h3>
          <p>${solutions.monitor}</p>
        </div>
        <p class="note">${solutions.note}</p>
      </div>
    </section>
    <section id="research" class="wrap grid split">
      <div>
        ${label('Research')}
        <h2>${lines(research.heading)}</h2>
        <p class="lead">${research.body}</p>
      </div>
      <ol class="timeline">
        ${research.stages.map(([date,name,description]) => `<li>
          <span>${date}</span><h3>${name}</h3><p>${description}</p>
        </li>`).join('')}
      </ol>
    </section>
    <section id="about" class="muted">
      <div class="wrap grid split">
        <div>${label('About')}<h2>${lines(about.heading)}</h2></div>
        <p>${about.body}</p>
      </div>
    </section>
  </main>
  <footer id="contact" class="wrap">
    <div class="contact">
      <h2>${footer.heading}</h2>
      <a href="mailto:${site.contact}">${site.contact}${icon('external')}</a>
    </div>
    <div class="bottom">
      ${brand}
      <small>© ${new Date().getFullYear()} AsNumeric</small>
      <a href="#top">${footer.top}${icon('up')}</a>
    </div>
  </footer>
</body>
</html>`
}
