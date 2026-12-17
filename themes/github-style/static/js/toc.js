(() => {
  const list = document.querySelector('#toc-list');
  const headings = document.querySelectorAll('.article-content :is(h1,h2,h3,h4,h5,h6)[id]');
  if (!headings.length) {
    list.closest('aside').hidden = true;
    return;
  }
  if (window.matchMedia('(max-width: 999px)').matches) list.parentElement.open = false;
  for (const heading of headings) {
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent;
    list.appendChild(link);
  }
})();
