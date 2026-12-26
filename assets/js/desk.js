(() => {
  const desk = document.querySelector('#desk')
  const card = desk.querySelector('.specimen')
  const art = card.querySelector('img')
  const drawers = [...desk.querySelectorAll('.drawer')]
  const rows = [...desk.querySelectorAll('.sample')]
  const language = document.querySelector('.journal-head .lang')
  const base = language.getAttribute('href')
  const assets = new URL('.', art.src)
  let current

  function display(row) {
    if (current === row) return
    current?.classList.remove('selected')
    current = row
    row.classList.add('selected')
    const {art: file, description, kind, action} = row.dataset
    card.href = row.href
    art.src = new URL(file, assets)
    card.querySelector('h2').textContent = row.firstElementChild.textContent
    card.querySelector('.item-kind').textContent = kind
    card.querySelector('.turn span').textContent = action
    card.querySelector('p').textContent = description.replaceAll('<br>', '\n')
    card.dataset.section = drawers.indexOf(row.closest('details')) + 1
  }
  for (const drawer of drawers) {
    drawer.addEventListener('toggle', () => {
      if (!drawer.open) return
      for (const other of drawers) if (other !== drawer) other.open = false
      if (!drawer.contains(current)) display(drawer.querySelector('.sample'))
    })
    for (const link of drawer.querySelectorAll('.sample')) {
      link.addEventListener('focus', () => display(link))
      link.addEventListener('pointermove', event => {
        if (event.pointerType !== 'touch') display(link)
      })
    }
  }
  // Save the selection on this visit only, so Back reopens the same entry.
  desk.addEventListener('click', event => {
    const link = event.target.closest('.sample, .specimen, .shelf-link')
    if (!link) return
    if (link.matches('.sample')) display(link)
    history.replaceState({ ...history.state, sample: rows.indexOf(current) }, '')
  })
  const saved = rows[history.state?.sample] || rows[0]
  saved.closest('details').open = true
  display(saved)
  function syncLanguage() {
    language.href = base + location.hash
  }
  addEventListener('hashchange', syncLanguage)
  syncLanguage()
})()
