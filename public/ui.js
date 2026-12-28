const toggle = document.querySelector('.toggle')
const navigation = document.querySelector('#navigation')
const mobile = matchMedia('(max-width: 760px)')
toggle.hidden = false

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false')
}
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'))
})
const contact = document.querySelector('.contact-link')
function arrangeMenu() {
  closeMenu()
  if (mobile.matches) toggle.before(contact)
  else navigation.after(contact)
}
arrangeMenu()
mobile.addEventListener('change', arrangeMenu)
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) closeMenu()
})
document.addEventListener('focusin', event => {
  if (!navigation.contains(event.target) && event.target !== toggle) closeMenu()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    toggle.focus()
  }
})

for (const group of document.querySelectorAll('.examples')) {
  const controls = group.querySelector('.controls')
  const buttons = controls.querySelectorAll('button')
  const examples = group.querySelectorAll('.example')
  controls.hidden = false
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    buttons.forEach((item, i) => {
      item.setAttribute('aria-pressed', String(i === index))
      examples[i].hidden = i !== index
    })
  }))
}

const figure = document.querySelector('.hero figure')
const motion = figure.querySelector('.motion-toggle')
const pointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
motion.hidden = false
motion.addEventListener('click', () => {
  const paused = figure.classList.toggle('paused')
  motion.setAttribute('aria-label', paused ? motion.dataset.play : motion.dataset.pause)
  resetPosition()
})

new IntersectionObserver(([entry]) => {
  figure.classList.toggle('offscreen', !entry.isIntersecting)
}).observe(figure)

const hero = document.querySelector('.hero')
hero.addEventListener('pointermove', event => {
  if (!pointer.matches || event.pointerType !== 'mouse' || figure.classList.contains('paused')) return
  const bounds = hero.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - .5
  const y = (event.clientY - bounds.top) / bounds.height - .5
  figure.style.setProperty('--x', x * 24 + 'px')
  figure.style.setProperty('--y', y * 16 + 'px')
})
function resetPosition() {
  figure.style.removeProperty('--x')
  figure.style.removeProperty('--y')
}
hero.addEventListener('pointerleave', resetPosition)
pointer.addEventListener('change', resetPosition)
