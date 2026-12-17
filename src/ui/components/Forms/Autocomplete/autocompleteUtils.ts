import { sanitize } from 'core-ts';
import type { AutocompleteOption } from './autocomplete.types';

interface FoldedText {
  text: string;
  /** Position, dans la source, du caractère d'origine de chaque caractère replié. */
  starts: number[];
  ends: number[];
}

/**
 * Replie un texte pour la comparaison (minuscules, sans accents : `sanitize` de core-ts, caractère par
 * caractère) en gardant la position de chaque caractère dans la source, pour surligner la correspondance.
 */
const fold = (source: string): FoldedText => {
  let text = '';
  const starts: number[] = [];
  const ends: number[] = [];
  let index = 0;

  for (const char of source) {
    for (const folded of sanitize(char)) {
      text += folded;
      starts.push(index);
      ends.push(index + char.length);
    }
    index += char.length;
  }

  return { text, starts, ends };
};

/** Forme comparable d'une saisie : sans accents, sans casse, sans espaces en bordure. */
export const normalizeSearch = (value: string): string => fold(value.trim()).text;

/** Deux textes identiques à la casse et aux accents près (« Musique » = « musique »). */
export const isSameText = (a: string, b: string): boolean => normalizeSearch(a) === normalizeSearch(b);

/** Position `[début, fin[` de `query` dans `label`, ou `null` sans correspondance. */
export const findMatch = (label: string, query: string): [number, number] | null => {
  const needle = normalizeSearch(query);
  if (!needle) return null;

  const haystack = fold(label);
  const at = haystack.text.indexOf(needle);
  if (at === -1) return null;

  return [haystack.starts[at] ?? 0, haystack.ends[at + needle.length - 1] ?? label.length];
};

export interface HighlightPart {
  text: string;
  match: boolean;
}

/** Découpe `label` autour de la correspondance avec `query` (rendue en gras dans le menu). */
export const highlightMatch = (label: string, query: string): HighlightPart[] => {
  const range = findMatch(label, query);
  if (!range) return [{ text: label, match: false }];

  const [start, end] = range;
  return [
    { text: label.slice(0, start), match: false },
    { text: label.slice(start, end), match: true },
    { text: label.slice(end), match: false },
  ].filter((part) => part.text !== '');
};

/**
 * Filtre local par défaut : les libellés qui contiennent la saisie, insensible à la casse et aux accents.
 * Ceux qui commencent par la saisie passent devant, puis ceux dont un mot commence par elle.
 */
export const filterAutocompleteOptions = (
  options: AutocompleteOption[],
  query: string,
): AutocompleteOption[] => {
  const needle = normalizeSearch(query);
  if (!needle) return options;

  return options
    .map((option, index) => {
      const haystack = fold(option.label).text;
      const at = haystack.indexOf(needle);
      const rank = at === 0 ? 0 : /\s/.test(haystack[at - 1] ?? '') ? 1 : 2;
      return { option, index, at, rank };
    })
    .filter((entry) => entry.at !== -1)
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((entry) => entry.option);
};

/** Découpe un texte collé sur les séparateurs (hors touches comme `Enter`) et les retours à la ligne. */
export const splitFreeValues = (text: string, separators: string[]): string[] => {
  const characters = separators.filter((separator) => separator.length === 1);
  const escaped = characters.map((character) => character.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&')).join('');
  const pattern = new RegExp(`[\\n\\r${escaped}]+`);
  return text
    .split(pattern)
    .map((part) => part.trim())
    .filter(Boolean);
};

/** Index de la prochaine option active (flèches), en sautant les options désactivées, avec bouclage. */
export const nextEnabledIndex = (disabled: boolean[], from: number, step: 1 | -1): number => {
  const count = disabled.length;
  if (count === 0) return -1;

  let index = from;
  for (let attempt = 0; attempt < count; attempt += 1) {
    index = index < 0 ? (step === 1 ? 0 : count - 1) : (index + step + count) % count;
    if (!disabled[index]) return index;
  }
  return -1;
};
