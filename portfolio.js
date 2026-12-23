(() => {
  const root = document.documentElement
  const menu = document.querySelector('#nav')
  const toggle = document.querySelector('#toggle')
  const locale = document.querySelector('#locale')
  const status = document.querySelector('#status')
  const key = 'mm-portfolio-language'
  const initialTitle = document.title
  function applyLanguage(lang) {
    const ar = lang === 'ar'
    root.lang = ar ? 'ar' : 'en'
    root.dir = ar ? 'rtl' : 'ltr'
    document.title = ar ? document.querySelector('h1 [lang=ar]').innerText.replace(/\n/g, ' ') + ' | هندسة الحاسوب والأتمتة الصناعية' : initialTitle
    status.textContent = ''
  }
  try { applyLanguage(localStorage.getItem(key)) } catch {}
  locale.addEventListener('click', () => {
    applyLanguage(root.lang === 'en' ? 'ar' : 'en')
    try { localStorage.setItem(key, root.lang) } catch {}
  })
  function openMenu(open) {
    toggle.setAttribute('aria-expanded', String(open))
    menu.classList.toggle('open', open)
  }
  document.addEventListener('click', e => openMenu(toggle.contains(e.target) && !menu.classList.contains('open')))
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      openMenu(false)
      toggle.focus()
    }
  })
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const field = button.dataset.filter
      document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)))
      document.querySelectorAll('[data-field]').forEach(card => {
        card.hidden = field !== 'all' && field !== card.dataset.field
      })
    })
  })
  document.querySelector('#copy').addEventListener('click', async () => {
    const link = document.querySelector('.mail a')
    const ar = root.lang === 'ar'
    try {
      await navigator.clipboard.writeText(link.textContent.trim())
      status.textContent = ar ? 'تم نسخ البريد الإلكتروني' : 'Email copied'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(link)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = ar ? 'انسخ العنوان المحدد' : 'Copy the selected email address'
    }
  })
})()
