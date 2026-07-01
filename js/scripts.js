'use strict'

const sections = document.querySelectorAll('.container')
const sectBtns = document.querySelectorAll('.buttons')
const sectBtn = document.querySelectorAll('.btn')
const allSections = document.querySelector('.main-content')

function setActiveSection(id) {
   sections.forEach((section) => section.classList.remove('active'))
   const element = document.getElementById(id)
   if (element) element.classList.add('active')

   sectBtn.forEach((btn) => {
      const isActive = btn.dataset.id === id
      btn.classList.toggle('active-btn', isActive)
      btn.setAttribute('aria-selected', isActive)
   })
}

function pageTransitions() {
   sectBtn.forEach((btn) => {
      btn.addEventListener('click', function () {
         setActiveSection(this.dataset.id)
      })

      btn.addEventListener('keydown', function (e) {
         if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setActiveSection(this.dataset.id)
         }
      })
   })

   allSections.addEventListener('click', (e) => {
      const id = e.target.dataset.id
      if (id) {
         sectBtns.forEach((btn) => btn.classList.remove('active'))
         setActiveSection(id)
      }
   })
}

document.querySelector('.theme-btn').addEventListener('click', () => {
   document.body.classList.toggle('light-mode')
})

document.querySelector('.theme-btn').addEventListener('keydown', (e) => {
   if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      document.body.classList.toggle('light-mode')
   }
})

document.querySelectorAll('.collapsible-btn').forEach((btn) => {
   btn.addEventListener('click', () => {
      const collapsible = btn.closest('.collapsible')
      const expanded = collapsible.classList.toggle('expanded')
      btn.textContent = expanded ? 'Show less' : 'Show more'
      btn.setAttribute('aria-expanded', expanded)
   })
})

document.querySelector('.back-to-top').addEventListener('click', (e) => {
   e.preventDefault()
   setActiveSection('home')
})

pageTransitions()
