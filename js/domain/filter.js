import { stripAccents } from './pinyin.js';

export const STATUS_ALL = 'all';
export const STATUS_UNLEARNED = 'unlearned';

const searchText = (word) => {
  const spaced = word.pinyin.join(' ');
  const joined = word.pinyin.join('');
  return `${word.id} ${word.hanzi} ${spaced} ${joined} ${word.fr} ${word.en}`;
};

export const matchesWord = (word, { query, category, statusTab: status }, store) => {
  if (category !== 'all' && word.category !== category) return false;
  if (status === STATUS_UNLEARNED && store.has(word.id)) return false;
  if (!query) return true;
  return stripAccents(searchText(word)).includes(stripAccents(query));
};

export const filterWords = (words, criteria, store) => words.filter((word) => matchesWord(word, criteria, store));
