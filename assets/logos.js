// Logo concepts under review. Each page reads the chosen concept from ?logo=E or F
// or from the last choice saved in this browser. Once the customer picks one,
// set DEFAULT to it and remove the switcher from index.html.
window.HF = (() => {
  const DEFAULT = 'E';
  const concepts = {
    E: { name: 'Emblem', folder: 'E_Emblem', slug: 'Emblem', nav: 'Wordmark', primary: 'Stacked', mono: 'Espresso',
         idea: 'A sauna host stands in the water, raising a towel as fire and ice meet above her. The illustration brings the ritual to life; a woven ampersand pairs ember and glacier tones in the wordmark.',
         voice: 'Elegant and grounded, with a sense of ritual. Playfair Display and Jost create a considered balance, supported by a single-colour espresso option.' },
    F: { name: 'Flowing', folder: 'F_Flowing', slug: 'Flowing', nav: 'Wordmark', primary: 'Stacked', mono: 'Espresso',
         idea: 'A back-facing sauna host raises a towel between a contained flame and a curling wave. The revised figure brings the two concepts closer, while the flowing ampersand carries the contrast into the wordmark.',
         voice: 'Warm and expressive, with a more balanced illustration. Fraunces and Jost give the identity a distinctive voice across the sauna, signage, towels, and digital touchpoints.' }
  };
  // Every lockup each system ships with (file name part, label).
  const lockups = [
    ['Stacked', 'Stacked: emblem, name and tagline'],
    ['Horizontal', 'Horizontal'],
    ['Inline', 'Inline, for website headers'],
    ['Mark', 'Emblem only'],
    ['Wordmark', 'Name only'],
    ['WordmarkTagline', 'Name and tagline'],
    ['Monogram', 'Ampersand monogram']
  ];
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
  return { concepts, lockups, src, current, remember, DEFAULT };
})();
