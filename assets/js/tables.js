// 表格在窄屏下横向溢出时，在表格下方显示一行滑动提示；放得下就不显示。
(() => {
  const en = document.documentElement.lang.startsWith('en');
  const tables = Array.from(document.querySelectorAll('.article table')).map(table => {
    const hint = document.createElement('p');
    hint.className = 'table-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.textContent = en ? '← Swipe left for the full table' : '← 左滑查看完整表格';
    table.insertAdjacentElement('afterend', hint);
    return [table, hint];
  });
  if (!tables.length) return;
  function update() {
    for (const [table] of tables) {
      table.classList.toggle('is-scrollable', table.scrollWidth > table.clientWidth + 1);
    }
  }
  ['resize', 'load', 'pageshow'].forEach(event => window.addEventListener(event, update));
  document.fonts.ready.then(update);
  update();
})();
