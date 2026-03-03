import './style.css'
import { renderHome } from './pages/home.js'
import { renderMateriali, bindMateriali } from './pages/materiali.js'
import { renderQuizMC, bindQuizMC } from './pages/quiz-mc.js'
import { renderQuizAperto, bindQuizAperto } from './pages/quiz-aperto.js'

const app = document.getElementById('app')

const pages = {
  home: { render: renderHome, bind: null },
  materiali: { render: renderMateriali, bind: bindMateriali },
  'quiz-mc': { render: renderQuizMC, bind: bindQuizMC },
  'quiz-aperto': { render: renderQuizAperto, bind: bindQuizAperto },
}

function navigate(page) {
  const target = pages[page] || pages['home']

  // Aggiorna stile nav bottoni
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page)
  })

  app.innerHTML = target.render()

  if (target.bind) target.bind()

  // Collega card home clickabili
  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.goto))
  })

  // Salva la pagina corrente nell'URL hash
  window.location.hash = page
}

// Hamburger menu toggle
const hamburger = document.querySelector('.nav-hamburger')
const navLinks = document.querySelector('.nav-links')

hamburger?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open')
  hamburger.classList.toggle('open', isOpen)
  hamburger.setAttribute('aria-expanded', isOpen)
})

function closeMenu() {
  navLinks?.classList.remove('open')
  hamburger?.classList.remove('open')
  hamburger?.setAttribute('aria-expanded', 'false')
}

// Chiudi menu cliccando fuori
document.addEventListener('click', (e) => {
  if (!e.target.closest('.site-nav')) closeMenu()
})

// Ripple effect su tutti i .btn
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn')
  if (!btn || btn.disabled) return
  const circle = document.createElement('span')
  const diameter = Math.max(btn.clientWidth, btn.clientHeight)
  const radius = diameter / 2
  const rect = btn.getBoundingClientRect()
  circle.style.cssText = `width:${diameter}px;height:${diameter}px;left:${e.clientX - rect.left - radius}px;top:${e.clientY - rect.top - radius}px`
  circle.classList.add('ripple')
  btn.querySelector('.ripple')?.remove()
  btn.appendChild(circle)
})

// Click sul logo → home
document.querySelector('.nav-logo').addEventListener('click', () => navigate('home'))

// Navigazione da navbar
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    navigate(btn.dataset.page)
    closeMenu()
  })
})

// Gestione back/forward browser
window.addEventListener('hashchange', () => {
  const page = window.location.hash.replace('#', '') || 'home'
  navigate(page)
})

// Avvio: carica la pagina dall'hash o home
const initialPage = window.location.hash.replace('#', '') || 'home'
navigate(initialPage)
