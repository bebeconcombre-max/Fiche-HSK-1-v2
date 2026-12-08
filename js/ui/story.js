import { byId } from '../core/dom.js';
import { createTokenizer, isHsk2Entry } from '../domain/tokenizer.js';

export const buildLexicon = (allWords, extraEntries) => {
  const lexicon = {};
  for (const word of allWords) {
    const entry = { py: word.pinyin.join(' '), fr: word.fr, tag: `HSK 1 — N°${word.id}` };
    lexicon[word.hanzi] = entry;
    const shortHanzi = word.hanzi.split(' (')[0];
    if (shortHanzi !== word.hanzi) lexicon[shortHanzi] = entry;
  }
  return { ...lexicon, ...extraEntries };
};

export const initStory = ({ lexicon }) => {
  const tokenize = createTokenizer(lexicon);

  const renderTokens = (element) => {
    const fragment = document.createDocumentFragment();
    for (const token of tokenize(element.textContent)) {
      if (token.type === 'word') {
        const span = document.createElement('span');
        span.className = `story-word${isHsk2Entry(token.entry) ? ' hsk2-word' : ''}`;
        span.dataset.word = token.value;
        span.lang = 'zh-Hans';
        span.textContent = token.value;
        fragment.appendChild(span);
      } else {
        fragment.appendChild(document.createTextNode(token.value));
      }
    }
    element.replaceChildren(fragment);
  };

  const retokenize = () => document.querySelectorAll('.story-zh, .tokenize-zh').forEach(renderTokens);
  retokenize();

  const usedHsk1 = new Set();
  document.querySelectorAll('.story-zh').forEach((element) => {
    for (const token of tokenize(element.textContent)) {
      if (token.type === 'word' && token.entry.tag?.includes('HSK 1')) usedHsk1.add(token.value);
    }
  });
  const coverage = byId('storyCoverage');
  if (coverage) coverage.textContent = String(usedHsk1.size);

  return { retokenize };
};

export const updateStoryVisibility = ({ query, statusTab }) => {
  const story = byId('storySection');
  if (story) story.hidden = Boolean(query) || statusTab === 'unlearned';
};
