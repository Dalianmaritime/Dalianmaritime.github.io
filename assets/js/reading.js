(() => {
  const essay = document.querySelector('.essay');
  const links = Array.from(document.querySelectorAll('.guide nav a'));
  const sections = Array.from(essay.children);
  const percent = document.querySelector('.percent');
  const toc = document.querySelector('.small-toc');
  const foreword = !!document.querySelector('#purple-book');
  let active, pending, saved;

  function update() {
    pending = false;
    const top = window.scrollY;
    const end = essay.getBoundingClientRect().bottom + top - innerHeight * .9;
    const read = Math.min(1, Math.max(0, top / Math.max(1, end)));
    const current = sections.reduce((i, section, j) =>
      section.getBoundingClientRect().top <= innerHeight * .22 ? j : i, 0);
    if (active !== current) {
      if (active !== undefined) links[active].removeAttribute('aria-current');
      links[current].setAttribute('aria-current', 'location');
      active = current;
    }
    document.documentElement.style.setProperty('--read', read);
    if (foreword && read > .02) {
      const anchor = read >= .99 ? '' : links[current].hash;
      if (anchor !== saved) {
        saved = anchor;
        try {
          if (anchor) localStorage.setItem('notes.foreword.chapter', anchor);
          else localStorage.removeItem('notes.foreword.chapter');
        } catch { /* Reading works without browser storage. */ }
      }
    }
    const value = Math.floor(read * 100) + '%';
    if (percent.textContent !== value) percent.textContent = value;
  }
  function schedule() {
    if (!pending) requestAnimationFrame(update);
    pending = true;
  }
  toc.addEventListener('click', e => {
    if (e.target.closest('a')) toc.open = false;
  });
  ['scroll', 'resize', 'pageshow', 'load'].forEach(event => window.addEventListener(event, schedule));
  document.fonts.ready.then(schedule);
  update();
})();
