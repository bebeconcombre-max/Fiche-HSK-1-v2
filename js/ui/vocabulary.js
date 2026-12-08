import { byId, escAttr } from '../core/dom.js';
import { filterWords } from '../domain/filter.js';
import { detectTone, mapHanziToSyllables, syllableAt } from '../domain/pinyin.js';

const HANZI_RE = /[\u4e00-\u9fff]/;

const toneCharButton = (char, tone) =>
  `<button type="button" class="tone-char vocab-char tone-${tone}" lang="zh-Hans" data-char="${escAttr(char)}" aria-label="Inspecter le caractère ${escAttr(char)}" title="Voir le tracé et l'étymologie">${char}</button>`;

const formatHanzi = (word) =>
  mapHanziToSyllables(word)
    .map(({ char, syllableIndex }) => {
      if (!HANZI_RE.test(char)) return escAttr(char);
      return toneCharButton(char, detectTone(syllableAt(word, syllableIndex)));
    })
    .join('');

const exampleTail = (example) => {
  const parts = [];
  if (example.pinyin) parts.push(example.pinyin);
  if (example.fr) parts.push(example.fr);
  return parts.length ? ` (${parts.join(' - ')})` : '';
};

export const initVocabulary = ({ categories, allWords, store, onCharClick, onToggle, onReset }) => {
  const container = byId('vocabularyContainer');
  const cardsById = new Map();
  const sections = [];
  const subgroups = [];
  const exampleItems = [];
  const exampleBoxes = [];

  const render = () => {
    const fragment = document.createDocumentFragment();

    for (const cat of categories) {
      const section = document.createElement('section');
      section.className = `category-section ${cat.cssClass}`;
      section.dataset.cat = cat.id;

      const totalInCat = cat.subgroups.reduce((acc, sg) => acc + sg.words.length, 0);
      let html = `
        <div class="category-header">
          <h2>${cat.title}</h2>
          <span class="badge-count">${cat.range} (${totalInCat} mots)</span>
        </div>
        <div class="logic-note">${cat.logic}</div>
      `;

      for (const sg of cat.subgroups) {
        html += `<div class="sub-group-wrapper"><div class="sub-group-title">${sg.name}</div><div class="words-grid">`;
        for (const word of sg.words) {
          const isLearned = store.has(word.id);
          html += `
            <article class="word-card${isLearned ? ' learned' : ''}" data-id="${word.id}">
              <div>
                <div class="card-top">
                  <span class="word-num">N° ${word.id}</span>
                  <input type="checkbox" class="check-learned" title="Marquer comme appris"
                         aria-label="Marquer « ${escAttr(word.hanzi)} » comme appris"${isLearned ? ' checked' : ''}>
                </div>
                <div class="hanzi" lang="zh-Hans">${formatHanzi(word)}</div>
                <div class="pinyin">${escAttr(word.pinyin.join(' '))}</div>
                <div class="meaning">${escAttr(word.fr)}</div>
                <div class="meaning-en">(${escAttr(word.en)})</div>
              </div>
              <div class="mnemonic">💡 ${escAttr(word.tip)}</div>
            </article>
          `;
        }
        html += `</div>`;

        if (sg.words.some((w) => w.example)) {
          html += `<div class="cat-examples-box"><h3>PHRASES D'EXEMPLE ✍️:</h3><ul>`;
          for (const word of sg.words) {
            if (!word.example) continue;
            html += `<li data-word-id="${word.id}">
              <span class="ex-num-label">n°${word.id} :</span>
              <span class="ex-zh-bold tokenize-zh" lang="zh-Hans">${escAttr(word.example.zh)}</span>${escAttr(exampleTail(word.example))}
            </li>`;
          }
          html += `</ul></div>`;
        }
        html += `</div>`;
      }

      section.innerHTML = html;
      fragment.appendChild(section);
    }

    container.replaceChildren(fragment);

    cardsById.clear();
    sections.length = 0;
    subgroups.length = 0;
    exampleItems.length = 0;
    exampleBoxes.length = 0;

    container.querySelectorAll('.word-card').forEach((card) => cardsById.set(Number(card.dataset.id), card));
    container.querySelectorAll('.category-section').forEach((section) => {
      sections.push({
        el: section,
        wordIds: [...section.querySelectorAll('.word-card')].map((card) => Number(card.dataset.id)),
      });
    });
    container.querySelectorAll('.sub-group-wrapper').forEach((wrapper) => {
      subgroups.push({
        el: wrapper,
        wordIds: [...wrapper.querySelectorAll('.word-card')].map((card) => Number(card.dataset.id)),
      });
    });
    container.querySelectorAll('.cat-examples-box li').forEach((li) => {
      exampleItems.push({ el: li, wordId: Number(li.dataset.wordId), text: li.textContent });
    });
    container.querySelectorAll('.cat-examples-box').forEach((box) => {
      exampleBoxes.push({
        el: box,
        wordIds: [...box.querySelectorAll('li')].map((li) => Number(li.dataset.wordId)),
      });
    });
  };

  const updateProgress = () => {
    const count = store.size;
    const total = allWords.length;
    const remaining = total - count;
    const pct = Math.round((count / total) * 100);
    byId('progressBar').style.width = `${pct}%`;
    byId('progressText').textContent = `Progression : ${count} / ${total} mots maîtrisés (${pct}%)`;
    const progressWrap = byId('progressWrap');
    if (progressWrap) progressWrap.setAttribute('aria-valuenow', String(count));
    const badge = byId('unlearnedCountBadge');
    if (badge) badge.textContent = remaining;
  };

  const applyFilter = (criteria) => {
    const { query, statusTab } = criteria;
    const visible = new Set(filterWords(allWords, criteria, store).map((w) => w.id));

    for (const [id, card] of cardsById) card.hidden = !visible.has(id);

    for (const sg of subgroups) {
      const visibleCount = sg.wordIds.filter((id) => visible.has(id)).length;
      const allLearned = sg.wordIds.length > 0 && sg.wordIds.every((id) => store.has(id));
      sg.el.hidden = (statusTab === 'unlearned' && allLearned) || visibleCount === 0;
    }
    for (const section of sections) {
      section.el.hidden = !section.wordIds.some((id) => visible.has(id));
    }

    for (const item of exampleItems) {
      const isHit = Boolean(query) && visible.has(item.wordId);
      item.el.hidden = Boolean(query) && !visible.has(item.wordId);
      item.el.classList.toggle('ex-hit', isHit && item.text.toLowerCase().includes(query.toLowerCase()));
    }

    for (const box of exampleBoxes) {
      box.el.hidden = Boolean(query) && !box.wordIds.some((id) => visible.has(id));
    }

    const emptyMsg = byId('emptyUnlearnedMsg');
    if (emptyMsg) emptyMsg.hidden = !(statusTab === 'unlearned' && !query && visible.size === 0);
  };

  const toggleLearned = (id, checked) => {
    store.toggle(id, checked);
    cardsById.get(id)?.classList.toggle('learned', checked);
    updateProgress();
    onToggle();
  };

  document.addEventListener('change', (event) => {
    if (!event.target.classList.contains('check-learned')) return;
    const card = event.target.closest('.word-card');
    if (card) toggleLearned(Number(card.dataset.id), event.target.checked);
  });

  document.addEventListener('click', (event) => {
    const charButton = event.target.closest('.vocab-char');
    if (charButton?.dataset.char) onCharClick(charButton.dataset.char);
  });

  render();
  updateProgress();

  return {
    applyFilter,
    updateProgress,
    resetView: () => {
      render();
      updateProgress();
    },
  };
};
