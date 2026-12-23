// Logo concepts under review. Each page reads the chosen concept from ?logo=E or F
// or from the last choice saved in this browser. Once the customer picks one,
// set DEFAULT to it and remove the switcher from index.html.
window.HF = (() => {
  const DEFAULT = 'E';
  const concepts = {
    E: { name: 'Emblem', folder: 'E_Emblem', slug: 'Emblem', nav: 'Wordmark', primary: 'Stacked', mono: 'Espresso',
         idea: 'The Aufgussmeister herself, waist-deep in Lake Michigan and raising the towel. The wave of heat she throws turns from flame into ice above her head. The name is set in classic capitals around a woven ampersand: an ember stroke and a glacier stroke, one over and one under.',
         voice: 'Ritual, elegant, spa-grade. Playfair Display capitals with Jost. Also works in a single espresso brown.' },
    F: { name: 'Flowing', folder: 'F_Flowing', slug: 'Flowing', nav: 'Wordmark', primary: 'Stacked', mono: 'Espresso',
         idea: 'She stands at the exact point where a wall of flame meets a breaking wave of ice, arms up, right in the collision. The name repeats the idea: a sweep of cold water slices clean through the ember ampersand.',
         voice: 'Warm, expressive, confident. Fraunces with Jost. Big on the tent, signs, towels and merch.' }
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
