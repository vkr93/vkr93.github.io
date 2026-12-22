const toggle = document.querySelector('#toggle')
const menu = document.querySelector('#navigation')
const mobile = window.matchMedia('(max-width: 880px)')

function setOpen(open) {
  menu.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', String(open))
  if (open) menu.querySelector('a').focus({preventScroll: true})
}

toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')))
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setOpen(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setOpen(false)
    toggle.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('.mast')) setOpen(false)
})
mobile.addEventListener('change', () => setOpen(false))
document.documentElement.classList.add('js')

// Section links on the homepage track the reader's position.
const links = [...menu.querySelectorAll('a[href^="#"]')]
if (links.length) {
  const sections = links.map(link => document.querySelector(link.hash))
  let active = -1
  function updateSection() {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3
    const line = window.innerHeight * .34
    let current = 0
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= line) current = i
    })
    if (atBottom) current = links.length - 1
    if (current === active) return
    if (active >= 0) links[active].removeAttribute('aria-current')
    links[current].setAttribute('aria-current', 'location')
    active = current
  }
  window.addEventListener('scroll', updateSection, {passive: true})
  window.addEventListener('resize', updateSection)
  updateSection()
}

const oldSections = {
  '#home-section': '#about', '#about-section': '#about',
  '#project-section': '#research', '#resume-section': '#experience',
  '#contact-section': '#contact', '#Experience': '#work', '#Industrial': '#work'
}
function followOldSection() {
  const target = oldSections[location.hash]
  if (target && document.querySelector(target)) location.replace(target)
}
window.addEventListener('hashchange', followOldSection)
followOldSection()
