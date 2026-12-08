export const TONE_LABELS = {
  1: '1er ton (ā) — Haut & Plat',
  2: '2e ton (á) — Montant',
  3: '3e ton (ǎ) — Bas & Creusé',
  4: '4e ton (à) — Descendant sec',
  5: '5e ton (a) — Neutre / Léger',
};

const TONE_MARKS = [
  /[\u0101\u0113\u012b\u014d\u016b\u01d6\u0100\u0112\u012a\u014c\u016a\u01d5]/,
  /[\u00e1\u00e9\u00ed\u00f3\u00fa\u01d8\u00c1\u00c9\u00cd\u00d3\u00da\u01d7]/,
  /[\u01ce\u011b\u01d0\u01d2\u01d4\u01da\u01cd\u011a\u01cf\u01d1\u01d3\u01d9]/,
  /[\u00e0\u00e8\u00ec\u00f2\u00f9\u01dc\u00c0\u00c8\u00cc\u00d2\u00d9\u01db]/,
];

export const detectTone = (syllable) => {
  const toneIndex = TONE_MARKS.findIndex((pattern) => pattern.test(syllable));
  return toneIndex === -1 ? 5 : toneIndex + 1;
};

export const stripAccents = (value) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const HANZI_RE = /[\u4e00-\u9fff]/;

/**
 * Associe à chaque caractère hanzi d'un mot l'index de sa syllabe.
 * Gère le 儿 rétroflexe, qui partage la syllabe précédente quand elle finit par -r.
 */
export const mapHanziToSyllables = (word) => {
  const mapping = [];
  let syllableIndex = 0;
  for (const char of word.hanzi) {
    if (!HANZI_RE.test(char)) {
      mapping.push({ char, syllableIndex: null });
      continue;
    }
    if (char === '儿' && syllableIndex > 0 && word.pinyin[syllableIndex - 1]?.endsWith('r')) {
      mapping.push({ char, syllableIndex: syllableIndex - 1 });
      continue;
    }
    mapping.push({ char, syllableIndex });
    syllableIndex++;
  }
  return mapping;
};

export const syllableAt = (word, syllableIndex) =>
  word.pinyin[syllableIndex] ?? word.pinyin[word.pinyin.length - 1] ?? '';
