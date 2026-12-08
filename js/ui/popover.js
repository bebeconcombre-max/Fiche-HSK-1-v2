import { byId } from '../core/dom.js';

export const initPopover = ({ getEntry }) => {
  const popover = byId('wordPopover');
  let activeSpan = null;

  const close = () => {
    popover.style.display = 'none';
    if (activeSpan) {
      activeSpan.classList.remove('active-word');
      activeSpan = null;
    }
  };

  const open = (target) => {
    const entry = getEntry(target.dataset.word);
    if (!entry) return;

    if (activeSpan) activeSpan.classList.remove('active-word');
    if (activeSpan === target && popover.style.display === 'block') {
      close();
      return;
    }
    activeSpan = target;
    target.classList.add('active-word');

    byId('popZh').textContent = target.dataset.word;
    byId('popPy').textContent = entry.py;
    byId('popFr').textContent = entry.fr;
    byId('popTag').textContent = entry.tag;

    popover.style.display = 'block';
    const rect = target.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();

    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(10, Math.min(left, window.innerWidth - popRect.width - 10));

    let top = rect.top - popRect.height - 8;
    if (top < 10) top = rect.bottom + 8;

    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  };

  document.addEventListener('click', (event) => {
    const target = event.target.closest('.story-word');
    if (target?.dataset.word) {
      event.stopPropagation();
      open(target);
    } else if (!event.target.closest('.word-popover')) {
      close();
    }
  });

  window.addEventListener('scroll', () => {
    if (popover.style.display === 'block') close();
  }, { passive: true });

  return { close };
};
