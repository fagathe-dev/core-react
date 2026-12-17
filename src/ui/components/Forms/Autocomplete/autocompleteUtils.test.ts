import { describe, expect, it } from 'vitest';
import {
  filterAutocompleteOptions,
  findMatch,
  highlightMatch,
  isSameText,
  nextEnabledIndex,
  normalizeSearch,
  splitFreeValues,
} from './autocompleteUtils';

const option = (label: string) => ({ value: label.toLowerCase(), label });

describe('recherche des options', () => {
  it('compare sans casse ni accents', () => {
    expect(normalizeSearch('  Orléans ')).toBe('orleans');
    expect(isSameText('Musique', 'musique')).toBe(true);
    expect(isSameText('Évry', 'evry')).toBe(true);
  });

  it('place les préfixes devant, puis les débuts de mot, puis le reste', () => {
    const options = ['Saint-Malo', 'La Rochelle', 'Rochefort', 'Laroche'].map(option);
    expect(filterAutocompleteOptions(options, 'roche').map((o) => o.label)).toEqual([
      'Rochefort',
      'La Rochelle',
      'Laroche',
    ]);
    expect(filterAutocompleteOptions(options, '  ')).toBe(options);
  });

  it('surligne la correspondance dans le libellé d’origine, accents compris', () => {
    expect(findMatch('Orléans', 'rle')).toEqual([1, 4]);
    expect(highlightMatch('Orléans', 'orle')).toEqual([
      { text: 'Orlé', match: true },
      { text: 'ans', match: false },
    ]);
    expect(highlightMatch('Lyon', 'xyz')).toEqual([{ text: 'Lyon', match: false }]);
  });

  it('découpe un texte collé sur les séparateurs et les retours à la ligne', () => {
    expect(splitFreeValues('a@b.fr, c@d.fr;\ne@f.fr ,', ['Enter', ',', ';'])).toEqual([
      'a@b.fr',
      'c@d.fr',
      'e@f.fr',
    ]);
  });

  it('parcourt les options actives en sautant les désactivées, avec bouclage', () => {
    const disabled = [false, true, false];
    expect(nextEnabledIndex(disabled, -1, 1)).toBe(0);
    expect(nextEnabledIndex(disabled, 0, 1)).toBe(2);
    expect(nextEnabledIndex(disabled, 2, 1)).toBe(0);
    expect(nextEnabledIndex(disabled, -1, -1)).toBe(2);
    expect(nextEnabledIndex([true], -1, 1)).toBe(-1);
  });
});
