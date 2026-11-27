// DRAFT: Raagan to verify every spelling of the name below.
// `glyph` is the first letter of the language's own name, in its own script.
// `font` is the Noto family used for the name and glyph (null = the site's Satoshi).
export const languages = [
  { code: 'ta', name: 'Tamil', glyph: 'த', text: 'ராகன் உ', font: 'Noto Sans Tamil' },
  { code: 'en', name: 'English', glyph: 'E', text: 'Raagan U', font: null },
  { code: 'ml', name: 'Malayalam', glyph: 'മ', text: 'രാഗൻ ഉ', font: 'Noto Sans Malayalam' },
  { code: 'kn', name: 'Kannada', glyph: 'ಕ', text: 'ರಾಗನ್ ಉ', font: 'Noto Sans Kannada' },
  { code: 'te', name: 'Telugu', glyph: 'తె', text: 'రాగన్ ఉ', font: 'Noto Sans Telugu' },
  { code: 'hi', name: 'Hindi', glyph: 'हि', text: 'रागन उ', font: 'Noto Sans Devanagari' },
];

export const DEFAULT_LANG = 1; // English

// Loads a tiny subset of each Noto font (just the characters we show) so switching has no flash.
export function preloadLanguageFonts() {
  languages.forEach((lang) => {
    if (!lang.font) return;
    const text = encodeURIComponent(lang.text + lang.glyph);
    const family = lang.font.replace(/ /g, '+');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${family}:wght@700&text=${text}&display=swap`;
    document.head.appendChild(link);
  });
}

// Splits a name into grapheme clusters so Indic letters keep their vowel signs.
export function splitGraphemes(text, code) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter(code, { granularity: 'grapheme' }).segment(text), (s) => s.segment);
  }
  return Array.from(text);
}
