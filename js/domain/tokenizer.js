const HANZI_RE = /[\u4e00-\u9fff]/;

/**
 * Segmentation gourmande (clés du plus long au plus court) d'un texte chinois
 * en entrées du lexique. Pure : aucun accès DOM.
 */
export const createTokenizer = (lexicon) => {
  const keys = Object.keys(lexicon).sort((a, b) => b.length - a.length);
  return (text) => {
    const tokens = [];
    let index = 0;
    while (index < text.length) {
      const matched = keys.find((key) => text.startsWith(key, index));
      if (matched) {
        tokens.push({ type: 'word', value: matched, entry: lexicon[matched] });
        index += matched.length;
      } else {
        const char = text[index];
        const last = tokens[tokens.length - 1];
        if (last?.type === 'text') last.value += char;
        else tokens.push({ type: 'text', value: char });
        index++;
      }
    }
    return tokens;
  };
};

export const isHsk2Entry = (entry) => Boolean(entry?.tag?.includes('HSK 2'));

export { HANZI_RE };
