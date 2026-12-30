const toggle = document.querySelector('.toggle')
const navigation = document.querySelector('#navigation')
const mobile = matchMedia('(max-width: 760px)')
const contact = document.querySelector('.contact-link')
toggle.hidden = false

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false')
}
function arrangeMenu() {
  closeMenu()
  if (mobile.matches) toggle.before(contact)
  else navigation.after(contact)
}
arrangeMenu()
mobile.addEventListener('change', arrangeMenu)
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'))
})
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

const controls = document.querySelector('.controls')
const buttons = controls.querySelectorAll('button')
controls.hidden = false
for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const option of buttons) {
      const active = option === button
      option.setAttribute('aria-pressed', String(active))
      document.getElementById(option.getAttribute('aria-controls')).hidden = !active
    }
  })
}

const visual = document.querySelector('.visual')
const pointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
function resetPosition() {
  visual.style.removeProperty('--x')
  visual.style.removeProperty('--y')
}
visual.addEventListener('pointermove', event => {
  if (!pointer.matches || event.pointerType !== 'mouse') return
  const bounds = visual.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - .5
  const y = (event.clientY - bounds.top) / bounds.height - .5
  visual.style.setProperty('--x', x * 20 + 'px')
  visual.style.setProperty('--y', y * 15 + 'px')
})
visual.addEventListener('pointerleave', resetPosition)
pointer.addEventListener('change', resetPosition)
