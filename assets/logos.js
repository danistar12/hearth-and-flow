// Logo concepts under review. Each page reads the chosen concept from ?logo=A..D
// or from the last choice saved in this browser. Once the customer picks one,
// set DEFAULT to it and remove the switcher from index.html.
window.HF = (() => {
  const DEFAULT = 'A';
  const concepts = {
    A: { name: 'Entwined', folder: 'A_Entwined', slug: 'Entwined', nav: 'Inline', primary: 'Stacked',
         idea: 'A classic italic ampersand, split into two strokes: ember and glacier wrap around each other, one over, one under. Fire and water held in the same knot.',
         voice: 'Elegant, editorial, spa-grade. Playfair Display with Jost.' },
    B: { name: 'Slice', folder: 'B_Slice', slug: 'Slice', nav: 'Wordmark', primary: 'Primary',
         idea: 'The ampersand is where Hearth meets Flow. A sweep of cold water slices clean through the ember bowl, right between the two words.',
         voice: 'Warm, characterful, confident. Fraunces with Jost.' },
    C: { name: 'Hearth Arch', folder: 'C_HearthArch', slug: 'HearthArch', nav: 'Inline', primary: 'Stacked',
         idea: 'A hearth arch filled with the lines of the lake. Where the flame rises through the water, the lines shift and turn to ember, so the mark still reads in one colour.',
         voice: 'Nordic, modern, architectural. Jost throughout.' },
    D: { name: 'Overprint', folder: 'D_Overprint', slug: 'Overprint', nav: 'Mark', primary: 'Primary',
         idea: 'HEARTH and FLOW stacked so tightly they crash into each other. The collision zone prints as a third colour, like a screen-printed event poster.',
         voice: 'Bold, loud, Chicago-poster energy. Big Shoulders with Jost.' }
  };
  const src = (k, lockup, style) => {
    const c = concepts[k];
    return `assets/logos/${c.folder}/HearthAndFlow_${c.slug}_${lockup}_${style}.svg`;
  };
  const current = () => {
    const q = new URLSearchParams(location.search).get('logo');
    if (q && concepts[q.toUpperCase()]) return q.toUpperCase();
    try { const s = localStorage.getItem('hf-logo'); if (s && concepts[s]) return s; } catch (e) {}
    return DEFAULT;
  };
  const remember = k => { try { localStorage.setItem('hf-logo', k); } catch (e) {} };
  return { concepts, src, current, remember, DEFAULT };
})();
