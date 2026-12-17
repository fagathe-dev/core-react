import { useEffect, useEffectEvent, useRef } from 'react';
import { useDebouncedValue } from 'core-react';

interface RemoteSearchOptions {
  onSearch?: (query: string) => void;
  delay: number;
  minChars: number;
}

/**
 * Appelle `onSearch` avec la saisie de l'utilisateur, après `delay` ms sans frappe et dès `minChars`
 * caractères. `typed` ne change qu'à la frappe : choisir une option ou vider le champ ne relance pas de recherche.
 */
export const useRemoteSearch = (typed: string, { onSearch, delay, minChars }: RemoteSearchOptions): void => {
  const debounced = useDebouncedValue(typed, delay);
  const lastEmitted = useRef(typed);
  const enabled = Boolean(onSearch);
  const emit = useEffectEvent((query: string) => onSearch?.(query));

  useEffect(() => {
    if (!enabled || debounced === lastEmitted.current) return;
    lastEmitted.current = debounced;
    if (debounced.trim().length >= minChars) emit(debounced);
  }, [enabled, debounced, minChars]);
};
