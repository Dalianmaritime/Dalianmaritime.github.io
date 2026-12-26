(() => {
  const collection = document.getElementById('essays');
  const links = [...collection.querySelectorAll('.filters a')];
  const shelves = [...collection.querySelectorAll('.shelf')];
  const language = document.querySelector('.lang');
  const switchUrl = language.getAttribute('href');
  function filter(scroll) {
    const id = location.hash.slice(1);
    const active = links.find(a => a.hash === location.hash) || links[0];
    links.forEach(a => {
      if (active === a) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    shelves.forEach(s => { s.hidden = active !== links[0] && s.id !== id; });
    language.href = switchUrl + (id === 'notes' ? '#notes' : id ? active.hash : '');
    if (scroll && (id === 'essays' || active !== links[0])) collection.scrollIntoView();
  }
  links.forEach(link => link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    filter(true);
  }));
  window.addEventListener('hashchange', () => filter(true));
  filter(false);
  if (location.hash) window.addEventListener('load', () => filter(true));

  // The bookmark contains only a chapter ID and stays in this browser.
  const resume = document.getElementById('resume');
  const resumeLabel = resume.textContent;
  function showBookmark() {
    let anchor;
    try { anchor = localStorage.getItem('notes.foreword.chapter'); } catch { return; }
    const chapter = [...document.querySelectorAll('.chapter-list a')].find(a => a.hash === anchor);
    resume.hidden = !chapter;
    if (chapter) {
      resume.href = chapter.href;
      resume.textContent = resumeLabel + ' · ' + chapter.lastChild.textContent.trim();
    }
  }
  window.addEventListener('pageshow', showBookmark);
})();
