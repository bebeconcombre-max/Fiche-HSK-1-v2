import { byId } from './core/dom.js';
import { createProgressStore } from './core/store.js';
import { STATUS_ALL } from './domain/filter.js';
import { buildLexicon, initStory, updateStoryVisibility } from './ui/story.js';
import { initVocabulary } from './ui/vocabulary.js';
import { initPopover } from './ui/popover.js';
import { initCharModal } from './ui/charModal.js';
import { initToolbar } from './ui/toolbar.js';
import { categories, allWords } from './data/hsk1/words.js';
import { extraEntries } from './data/hsk1/lexicon-extra.js';

const LEVEL = 1;

const store = createProgressStore(LEVEL);
const state = { query: '', category: 'all', statusTab: STATUS_ALL };
const lexicon = buildLexicon(allWords, extraEntries);

const refresh = () => {
  vocabulary.applyFilter(state);
  updateStoryVisibility(state);
  byId('schemasGrid').hidden = Boolean(state.query);
};

const charModal = initCharModal({ allWords });
initPopover({ getEntry: (word) => lexicon[word] });
const story = initStory({ lexicon });
const vocabulary = initVocabulary({
  categories,
  allWords,
  store,
  onCharClick: charModal.open,
  onToggle: refresh,
});

initToolbar({
  categories,
  totalCount: allWords.length,
  state,
  onChange: refresh,
  onReset: () => {
    store.clear();
    vocabulary.resetView();
    story.retokenize();
    vocabulary.updateProgress();
    refresh();
  },
});

byId('headerWordCount').textContent = String(allWords.length);
refresh();
