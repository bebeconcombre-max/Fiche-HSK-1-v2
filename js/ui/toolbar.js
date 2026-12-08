import { byId } from '../core/dom.js';
import { STATUS_ALL, STATUS_UNLEARNED } from '../domain/filter.js';

const BLUR_LABELS = {
  'hide-pinyin': 'Pinyin',
  'hide-meaning': 'Traductions',
  'blur-story-py': 'Pinyin de l\u2019histoire',
  'blur-story-fr': 'Traduction de l\u2019histoire',
};

const buttonIdFor = (className) =>
  `btn${className.replace(/(^|-)([a-z])/g, (_, __, letter) => letter.toUpperCase())}`;

const rangeLabel = (range) => range.replace('N\u00b0 ', '').replace(' \u00e0 ', '\u2013');

const toggleBlur = (scope, className, button) => {
  const active = scope.classList.toggle(className);
  button.setAttribute('aria-pressed', String(active));
  button.classList.toggle('active', active);
};

export const initToolbar = ({ categories, totalCount, state, onChange, onReset }) => {
  const searchInput = byId('searchInput');
  const categorySelect = byId('categorySelect');
  const tabAllWords = byId('tabAllWords');
  const tabUnlearnedWords = byId('tabUnlearnedWords');
  const resetButton = byId('resetProgress');
  const storySection = byId('storySection');
  const body = document.body;

  const optionAll = document.createElement('option');
  optionAll.value = 'all';
  optionAll.textContent = `Toutes les cat\u00e9gories (${totalCount})`;
  categorySelect.append(optionAll);
  for (const cat of categories) {
    const option = document.createElement('option');
    option.value = cat.id;
    option.textContent = `${cat.shortTitle} (${rangeLabel(cat.range)})`;
    categorySelect.append(option);
  }

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value.trim();
    onChange();
  });

  categorySelect.addEventListener('change', () => {
    state.category = categorySelect.value;
    onChange();
  });

  const setStatusTab = (tab) => {
    state.statusTab = tab;
    tabAllWords.setAttribute('aria-pressed', String(tab === STATUS_ALL));
    tabUnlearnedWords.setAttribute('aria-pressed', String(tab === STATUS_UNLEARNED));
    tabAllWords.classList.toggle('active', tab === STATUS_ALL);
    tabUnlearnedWords.classList.toggle('active', tab === STATUS_UNLEARNED);
    onChange();
  };
  tabAllWords.addEventListener('click', () => setStatusTab(STATUS_ALL));
  tabUnlearnedWords.addEventListener('click', () => setStatusTab(STATUS_UNLEARNED));

  for (const [className, label] of Object.entries(BLUR_LABELS)) {
    const button = byId(buttonIdFor(className));
    if (!button) continue;
    button.setAttribute('aria-pressed', String(body.classList.contains(className) || storySection?.classList.contains(className)));
    button.addEventListener('click', () => {
      if (className.startsWith('blur-story')) toggleBlur(storySection, className, button);
      else toggleBlur(body, className, button);
    });
  }

  document.addEventListener('click', (event) => {
    const reveal = event.target.closest('.pinyin, .meaning, .meaning-en, .mnemonic, .story-py, .story-fr, .quiz-ans');
    if (!reveal) return;
    if (reveal.classList.contains('quiz-ans')) {
      reveal.classList.toggle('is-revealed');
      return;
    }
    const scope = reveal.closest('.hide-pinyin, .hide-meaning, .blur-story-py, .blur-story-fr');
    if (scope) reveal.classList.toggle('is-revealed');
  });

  resetButton.addEventListener('click', () => {
    if (!window.confirm('Remettre la progression \u00e0 z\u00e9ro ?')) return;
    onReset();
  });

  return { setStatusTab };
};
