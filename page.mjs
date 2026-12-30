import { icon } from './icons.mjs'

const brand = '<a class="brand" href="#top"><img src="/mark.svg" width="35" height="27" alt="">AsNumeric</a>'
const sections = ['product', 'example', 'research', 'about']

function illustration(hero) {
  return `<figure class="visual">
    <div class="scene">
      <div class="orbit"></div>
      <img class="headphones" src="/headphones.webp" width="960" height="960" fetchpriority="high" alt="${hero.alt}">
      ${hero.choices.map((choice, index) => `<div class="callout ${index ? 'agent' : 'human'}">
        ${icon(index ? 'ai' : 'person')}
        <span>${choice}<b>${hero.criteria[index]}</b></span>
      </div>`).join('')}
    </div>
    <figcaption>${hero.caption}</figcaption>
  </figure>`
}

function experiment(demo, choices) {
  return `<section id="example" class="wrap">
    <div class="example-head">
      <div><span class="label">Experiment</span><h2>${demo.heading}</h2></div>
      <p>${demo.intro}</p>
    </div>
    <div class="experiment">
      <div class="inputs">
        <p>${demo.instruction}</p>
        <table>
          <thead><tr>${demo.specs.map(name => `<th scope="col">${name}</th>`).join('')}</tr></thead>
          <tbody>${demo.products.map(([product, ...specs]) => `<tr><th scope="row">${product}</th>${specs.map(spec => `<td>${spec}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
        <div class="controls" role="group" aria-label="${demo.controls}" hidden>
          ${demo.variants.map((item, i) => `<button type="button" aria-controls="result-${i}" aria-pressed="${i === 0}">${item.name}</button>`).join('')}
        </div>
      </div>
      <div class="outputs">
        <span class="sample">${demo.caption}</span>
        <div aria-live="polite" aria-atomic="true">
          ${demo.variants.map((item, i) => `<article id="result-${i}" ${i ? 'hidden' : ''}>
            <h3>${item.headline} <small>${item.detail}</small></h3>
            ${[item.choice,item.recommendation].map(([name,reason], j) => `<div class="choice">
              <h4>${icon(j ? 'ai' : 'person')}${choices[j]} <b>${name}</b></h4>
              <p>${reason}</p>
            </div>`).join('')}
            <div class="takeaway"><strong>${demo.next}</strong><p>${item.takeaway}</p></div>
          </article>`).join('')}
        </div>
      </div>
    </div>
    <p class="note">${demo.note}</p>
  </section>`
}

export function page(t, site, lang, seo, version) {
  const {hero, product, demo, research, about, footer} = t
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
  <link rel="preload" href="/numeric.woff2?v=${version}" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css?v=${version}">
  <script src="/ui.js?v=${version}" defer></script>
</head>
<body id="top">
  <a class="skip" href="#content">${t.skip}</a>
  <header>
    <div class="wrap bar">
      ${brand}
      <button class="toggle" hidden aria-label="${t.menu}" aria-expanded="false" aria-controls="navigation">${icon('menu')}${icon('close')}</button>
      <nav id="navigation" aria-label="${t.menu}">
        ${t.nav.map((name,i) => `<a href="#${sections[i]}">${name}</a>`).join('')}
      </nav>
      <a class="contact-link" href="#contact">${t.contact}${icon('external')}</a>
    </div>
  </header>
  <main id="content">
    <section class="wrap grid hero" aria-labelledby="headline">
      <div class="intro">
        <span class="label">${hero.label}</span>
        <h1 id="headline">${hero.heading.join('<br>')}</h1>
        <p>${hero.body}</p>
        <div class="actions">
          <a class="button primary" href="#example">${hero.action}${icon('right')}</a>
          <a class="button" href="#contact">${t.contact}${icon('external')}</a>
        </div>
      </div>
      ${illustration(hero)}
    </section>
    <section id="product" class="tint">
      <div class="wrap">
        <span class="label">How it works</span>
        <h2>${product.heading}</h2>
        <p class="lead">${product.intro}</p>
        <ol class="steps grid">
          ${product.steps.map(([title,body], i) => `<li>
            <div class="step-icon">${icon(['compare','paths','target'][i])}</div>
            <h3>${title}</h3>
            <p>${body}</p>
          </li>`).join('')}
        </ol>
      </div>
    </section>
    ${experiment(demo, hero.choices)}
    <section id="research" class="tint">
      <div class="wrap grid split">
        <div>
          <span class="label">Research</span>
          <h2>${research.heading}</h2>
          <p class="lead">${research.intro}</p>
        </div>
        <ol class="timeline">
          ${research.stages.map(([date, title, description]) => `<li>
            <span>${date}</span><h3>${title}</h3><p>${description}</p>
          </li>`).join('')}
        </ol>
      </div>
    </section>
    <section id="about" class="wrap grid split">
      <div><span class="label">About</span><h2>${about.heading}</h2></div>
      <div><p>${about.body}</p><strong>${about.founder}</strong></div>
    </section>
  </main>
  <footer id="contact">
    <div class="wrap">
      <div class="contact">
        <h2>${footer.heading}</h2>
        <p>${footer.body}</p>
        <a href="mailto:${site.contact}?subject=${encodeURIComponent('AsNumeric ' + t.contact)}">${site.contact}${icon('external')}</a>
      </div>
      <div class="bottom">
        ${brand}
        <small>© ${new Date().getFullYear()} AsNumeric</small>
        <a href="#top">${footer.top}${icon('up')}</a>
      </div>
    </div>
  </footer>
</body>
</html>`
}
