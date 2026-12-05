(() => {
  const items = [...document.querySelectorAll('a[data-lightbox]')];
  if (!items.length || !('HTMLDialogElement' in window)) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Image viewer');
  dialog.innerHTML = '<button class="close" type="button" aria-label="Close image viewer">×</button><button class="prev" type="button" aria-label="Previous image">←</button><img alt=""><button class="next" type="button" aria-label="Next image">→</button><p aria-live="polite"></p>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('p');
  let index = 0;
  let opener = null;
  const show = (nextIndex) => {
    index = (nextIndex + items.length) % items.length;
    const item = items[index];
    image.src = item.href;
    image.alt = item.querySelector('img')?.alt || '';
    caption.textContent = item.closest('figure')?.querySelector('figcaption')?.textContent || '';
  };
  items.forEach((item, itemIndex) => item.addEventListener('click', (event) => {
    event.preventDefault(); opener = item; show(itemIndex); dialog.showModal();
    document.body.style.overflow = 'hidden'; dialog.querySelector('.close').focus();
  }));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.next').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
  });
  dialog.addEventListener('close', () => { document.body.style.overflow = ''; image.removeAttribute('src'); opener?.focus(); });
})();
