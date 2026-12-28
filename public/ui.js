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
