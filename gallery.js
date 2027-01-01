(() => {
  const dialog = document.querySelector('#image-viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const image = dialog.querySelector('#viewer-image');
  const caption = dialog.querySelector('#viewer-caption');
  const close = dialog.querySelector('.viewer-close');
  let opener = null;
  document.querySelectorAll('main figure a').forEach(link => {
    const thumb = link.querySelector('img');
    if (!thumb) return;
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      image.src = link.href;
      image.alt = thumb.alt;
      caption.textContent = link.closest('figure').querySelector('figcaption')?.textContent.trim() || thumb.alt;
      dialog.showModal();
      document.body.classList.add('viewer-open');
      close.focus({preventScroll: true});
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('viewer-open');
    image.removeAttribute('src');
    if (opener) opener.focus({preventScroll: true});
    opener = null;
  });
})();
