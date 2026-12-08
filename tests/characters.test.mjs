import assert from 'node:assert/strict';
import test from 'node:test';

import { categories, allWords } from '../data/hsk1/words.js';
import { extraEntries } from '../data/hsk1/lexicon-extra.js';
import { characterDB } from '../data/hsk1/characters.js';
import { detectTone, stripAccents, mapHanziToSyllables } from '../js/domain/pinyin.js';
import { filterWords, STATUS_ALL, STATUS_UNLEARNED } from '../js/domain/filter.js';
import { createTokenizer } from '../js/domain/tokenizer.js';

const HANZI_RE = /[\u4e00-\u9fff]/;

test('le vocabulaire contient 150 mots numérotés de 1 à 150', () => {
  assert.equal(allWords.length, 150);
  const ids = allWords.map((w) => w.id).sort((a, b) => a - b);
  assert.deepEqual(ids, Array.from({ length: 150 }, (_, i) => i + 1));
  assert.equal(new Set(ids).size, 150);
});

test('chaque mot a un pinyin syllabique et un exemple structuré', () => {
  for (const word of allWords) {
    assert.ok(word.pinyin.length > 0, `pinyin manquant pour n°${word.id}`);
    assert.ok(word.pinyin.every((s) => s.length > 0), `syllabe vide pour n°${word.id}`);
    assert.ok(word.example, `exemple manquant pour n°${word.id}`);
    assert.ok(word.example.zh, `exemple zh manquant pour n°${word.id}`);
    assert.ok(word.example.pinyin, `exemple pinyin manquant pour n°${word.id}`);
    assert.ok(word.example.fr, `exemple fr manquant pour n°${word.id}`);
    assert.ok(word.fr, `traduction manquante pour n°${word.id}`);
  }
});

test('chaque hanzi du vocabulaire est couvert par la base de caractères', () => {
  const missing = [];
  for (const word of allWords) {
    for (const char of word.hanzi) {
      if (HANZI_RE.test(char) && !characterDB[char]) missing.push(`${char} (n°${word.id} ${word.hanzi})`);
    }
  }
  assert.deepEqual(missing, []);
});

test('le lexique couvre les hanzi de l\'histoire (mots HSK 2 inclus)', () => {
  assert.ok(Object.keys(extraEntries).length >= 50);
  const lexicon = {};
  for (const word of allWords) lexicon[word.hanzi] = word;
  const tokenizer = createTokenizer({ ...lexicon, ...extraEntries });
  const sample = '你好我叫王明，今年二十二岁。他们都很忙，但是都很高兴。今天星期三，我们一起去商店买衣服。';
  const tokens = tokenizer(sample);
  const covered = new Set(tokens.filter((t) => t.type === 'word').flatMap((t) => [...t.value]));
  const unmatched = [...sample].filter((c) => HANZI_RE.test(c) && !covered.has(c));
  assert.deepEqual(unmatched, []);
});

test('les corrections de contenu sont appliquées', () => {
  const byId = (id) => allWords.find((w) => w.id === id);

  assert.ok(byId(6).tip.includes('Ajoutez'));
  assert.ok(!byId(6).tip.includes('添加'));
  assert.ok(byId(7).tip.includes('Ajoutez'));
  assert.ok(byId(34).tip.includes('太好了'));
  assert.ok(!byId(34).tip.includes('太太 / 太过了'));
  assert.equal(byId(132).example.zh, '我住在北京。');
  assert.equal(byId(11).example.fr, 'Que manges-tu ?');
  assert.equal(byId(11).example.pinyin, 'Nǐ chī shénme?');
  assert.equal(byId(76).example.pinyin, 'Wǒ de xīn tóngxué.');
  assert.equal(byId(76).example.fr, 'Mon nouveau camarade.');
  assert.equal(byId(96).example.pinyin, 'Wǒ yǒu yì zhī xiǎo māo.');
  assert.equal(byId(113).example.pinyin, 'Wǒ yǒu yì zhī māo.');

  for (const word of allWords) {
    for (const field of [word.tip, word.example.fr, word.fr]) {
      assert.ok(!field.includes('Restauré du PDF'));
      assert.ok(!field.includes('Caractère restauré'));
      assert.ok(!field.includes('Corrigé vs PDF'));
      assert.ok(!field.includes('tableau PDF'));
    }
  }
});

test('le ton est déduit du pinyin', () => {
  assert.equal(detectTone('wǒ'), 3);
  assert.equal(detectTone('mā'), 1);
  assert.equal(detectTone('má'), 2);
  assert.equal(detectTone('mà'), 4);
  assert.equal(detectTone('ma'), 5);
});

test('la recherche ignore les accents et les espaces de syllabes', () => {
  const store = { has: () => false };
  const query = (q) => filterWords(allWords, { query: q, category: 'all', statusTab: STATUS_ALL }, store).map((w) => w.id);

  assert.ok(query('ni').includes(3));
  assert.ok(query('NǏ').includes(3));
  assert.ok(query('women').includes(2));
  assert.ok(query('xuexiao').some((id) => allWords.find((w) => w.id === id)?.hanzi.includes('学校')));
  assert.ok(query('école').length > 0);
  assert.ok(query('42').some((id) => id === 42));
});

test('le filtre respecte la catégorie et le statut appris', () => {
  const store = { has: (id) => id === 1 };
  const unlearned = filterWords(allWords, { query: '', category: 'all', statusTab: STATUS_UNLEARNED }, store);
  assert.equal(unlearned.length, 149);
  assert.equal(unlearned.some((w) => w.id === 1), false);

  const pronouns = filterWords(allWords, { query: '', category: 'pronoun', statusTab: STATUS_ALL }, store);
  assert.equal(pronouns.length, 15);
});

test('la correspondance hanzi → syllabe gère le 儿 rétroflexe', () => {
  const huar = { hanzi: '花儿', pinyin: ['huār'] };
  const mapping = mapHanziToSyllables(huar);
  assert.equal(mapping[1].syllableIndex, 0);
});

test('stripAccents normalise correctement', () => {
  assert.equal(stripAccents('Nǐ hǎo'), 'ni hao');
  assert.equal(stripAccents('École'), 'ecole');
});
