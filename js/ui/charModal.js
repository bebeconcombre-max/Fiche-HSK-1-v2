import { byId, escAttr, svgEl } from '../core/dom.js';
import { TONE_LABELS, detectTone, mapHanziToSyllables, syllableAt } from '../domain/pinyin.js';
import { characterDB } from '../../data/hsk1/characters.js';

const HANZIWRITER_URL = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5.0/dist/hanzi-writer.min.js';
const HANZIWRITER_INTEGRITY = 'sha384-p2WzfM2NW1JYnm3bFTXjUZyzgPx3NMnP4qIJN5M+PqItIAWRvwKyM7f/ZdFLFUad';
const STROKE_BOX_SIZE = 176;

let loader = null;
const loadHanziWriter = () => {
  if (window.HanziWriter) return Promise.resolve(window.HanziWriter);
  loader ??= new Promise((resolve, reject) => {
    const script = Object.assign(document.createElement('script'), {
      src: HANZIWRITER_URL,
      crossOrigin: 'anonymous',
      integrity: HANZIWRITER_INTEGRITY,
    });
    script.addEventListener('load', () => resolve(window.HanziWriter));
    script.addEventListener('error', () => {
      loader = null;
      reject(new Error('HanziWriter indisponible'));
    });
    document.head.append(script);
  });
  return loader;
};

export const initCharModal = ({ allWords }) => {
  const backdrop = byId('charModalBackdrop');
  let currentWriter = null;
  let currentCharData = null;
  let currentStepIndex = 0;
  let requestId = 0;
  let lastFocusedElement = null;

  const fallbackInfo = (char) => {
    const word = allWords.find((w) => w.hanzi.includes(char));
    if (!word) {
      return { pinyin: '?', tone: 5, definition: 'Caractère hors vocabulaire HSK 1.', etymology: 'Fiche indisponible.' };
    }
    const mapping = mapHanziToSyllables(word);
    const hit = mapping.find((m) => m.char === char);
    const syllable = syllableAt(word, hit?.syllableIndex ?? 0);
    return {
      pinyin: syllable,
      tone: detectTone(syllable),
      definition: `Caractère du mot « ${word.hanzi} » (${word.fr}).`,
      etymology: 'Fiche d\u2019étymologie pas encore rédigée pour ce caractère.',
    };
  };

  const getWordsUsingChar = (char) =>
    allWords
      .filter((w) => w.hanzi.includes(char))
      .slice(0, 4)
      .map((w) => `<strong>${escAttr(w.hanzi)}</strong> (${escAttr(w.pinyin.join(' '))} : ${escAttr(w.fr)})`)
      .join(' • ');

  const renderFallbackCalligraphy = (targetDiv, counter, char) => {
    const glyphSize = Math.round(STROKE_BOX_SIZE * 0.73);
    targetDiv.innerHTML = `<div style="width:${STROKE_BOX_SIZE}px;height:${STROKE_BOX_SIZE}px;display:flex;align-items:center;justify-content:center;font-size:${glyphSize}px;font-family:'KaiTi','STKaiti','BiauKai','Noto Serif CJK SC',serif;color:#0f172a;line-height:1;">${char}</div>`;
    counter.textContent = 'Rendu calligraphique KaiTi (pleins & déliés)';
  };

  const renderCalligraphy = async (char) => {
    const id = ++requestId;
    currentWriter = null;
    currentCharData = null;
    currentStepIndex = 0;

    const box = byId('tianZigeBox');
    const counter = byId('strokeCounter');
    box.innerHTML = '';

    const mid = STROKE_BOX_SIZE / 2;
    const gridSvg = svgEl('svg', { viewBox: `0 0 ${STROKE_BOX_SIZE} ${STROKE_BOX_SIZE}`, width: STROKE_BOX_SIZE, height: STROKE_BOX_SIZE });
    gridSvg.style.position = 'absolute';
    gridSvg.style.inset = '0';
    gridSvg.style.pointerEvents = 'none';
    gridSvg.innerHTML = `
      <line x1="${mid}" y1="0" x2="${mid}" y2="${STROKE_BOX_SIZE}" stroke="#fca5a5" stroke-width="1.2" stroke-dasharray="4,4"/>
      <line x1="0" y1="${mid}" x2="${STROKE_BOX_SIZE}" y2="${mid}" stroke="#fca5a5" stroke-width="1.2" stroke-dasharray="4,4"/>
      <line x1="0" y1="0" x2="${STROKE_BOX_SIZE}" y2="${STROKE_BOX_SIZE}" stroke="#fecaca" stroke-width="1" stroke-dasharray="3,4"/>
      <line x1="${STROKE_BOX_SIZE}" y1="0" x2="0" y2="${STROKE_BOX_SIZE}" stroke="#fecaca" stroke-width="1" stroke-dasharray="3,4"/>
    `;
    box.appendChild(gridSvg);

    const targetDiv = document.createElement('div');
    targetDiv.id = 'hanziWriterTarget';
    targetDiv.style.width = `${STROKE_BOX_SIZE}px`;
    targetDiv.style.height = `${STROKE_BOX_SIZE}px`;
    targetDiv.style.position = 'relative';
    targetDiv.style.zIndex = '2';
    box.appendChild(targetDiv);

    try {
      const HanziWriter = await loadHanziWriter();
      if (id !== requestId) return;
      const charData = await HanziWriter.loadCharacterData(char);
      if (id !== requestId) return;

      currentCharData = charData;
      currentStepIndex = charData.strokes.length;
      counter.textContent = `${charData.strokes.length} trait(s) calligraphique(s) • Pleins & déliés`;
      currentWriter = HanziWriter.create('hanziWriterTarget', char, {
        width: STROKE_BOX_SIZE,
        height: STROKE_BOX_SIZE,
        padding: 10,
        showOutline: true,
        outlineColor: '#e2e8f0',
        strokeColor: '#0f172a',
        radicalColor: '#dc2626',
        strokeAnimationSpeed: 1.15,
        delayBetweenStrokes: 240,
      });
      currentWriter.animateCharacter();
    } catch {
      if (id === requestId) renderFallbackCalligraphy(targetDiv, counter, char);
    }
  };

  const replayStrokes = () => {
    if (currentWriter && currentCharData) {
      currentStepIndex = currentCharData.strokes.length;
      byId('strokeCounter').textContent = `Animation complète (${currentCharData.strokes.length} traits)`;
      currentWriter.animateCharacter();
    }
  };

  const stepStroke = () => {
    if (!currentCharData) return;
    const total = currentCharData.strokes.length;
    currentStepIndex = currentStepIndex >= total ? 1 : currentStepIndex + 1;

    const targetDiv = byId('hanziWriterTarget');
    targetDiv.innerHTML = '';
    const svg = svgEl('svg', { viewBox: '0 0 1024 1024', width: STROKE_BOX_SIZE, height: STROKE_BOX_SIZE });
    const g = svgEl('g', { transform: 'scale(1, -1) translate(0, -900)' });

    currentCharData.strokes.forEach((d) => g.appendChild(svgEl('path', { d, fill: '#e2e8f0' })));
    for (let i = 0; i < currentStepIndex; i++) {
      g.appendChild(svgEl('path', { d: currentCharData.strokes[i], fill: i === currentStepIndex - 1 ? '#dc2626' : '#0f172a' }));
    }
    svg.appendChild(g);

    for (let i = 0; i < currentStepIndex; i++) {
      const median = currentCharData.medians[i];
      if (!median || median.length === 0) continue;
      const [mx, my] = median[0];
      const sy = 900 - my;
      const active = i === currentStepIndex - 1;
      svg.appendChild(svgEl('circle', { cx: mx, cy: sy, r: '44', fill: active ? '#dc2626' : '#2563eb' }));
      const txt = svgEl('text', { x: mx, y: sy + 16, 'font-size': '46', 'font-weight': 'bold', 'text-anchor': 'middle', fill: '#ffffff' });
      txt.textContent = String(i + 1);
      svg.appendChild(txt);
    }

    targetDiv.appendChild(svg);
    byId('strokeCounter').textContent = `Trait ${currentStepIndex} / ${total} (rouge = trait actif)`;
  };

  const open = (char) => {
    const info = characterDB[char] ?? fallbackInfo(char);
    byId('modalCharTitle').textContent = char;
    byId('modalCharPy').textContent = info.pinyin;
    byId('modalCharTone').textContent = TONE_LABELS[info.tone] ?? TONE_LABELS[1];
    byId('modalCharDef').textContent = info.definition;
    byId('modalCharEtym').textContent = info.etymology;

    const usages = getWordsUsingChar(char);
    byId('modalCharUsage').innerHTML = usages
      ? `📌 <strong>Mots HSK 1 utilisant « ${escAttr(char)} » :</strong> ${usages}`
      : `📌 <strong>Caractère du vocabulaire :</strong> « ${escAttr(char)} » (${escAttr(info.pinyin)})`;

    lastFocusedElement = document.activeElement;
    backdrop.classList.add('open');
    byId('charModalClose').focus();
    renderCalligraphy(char);
  };

  const close = () => {
    requestId += 1;
    backdrop.classList.remove('open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
    lastFocusedElement = null;
  };

  byId('charModalClose').addEventListener('click', close);
  byId('btnReplayStrokes').addEventListener('click', replayStrokes);
  byId('btnStepStroke').addEventListener('click', stepStroke);
  backdrop.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) close();
  });

  document.addEventListener('keydown', (event) => {
    if (!backdrop.classList.contains('open')) return;
    if (event.key === 'Escape') {
      close();
      return;
    }
    if (event.key === 'Tab') {
      const focusables = backdrop.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  return { open, close };
};
