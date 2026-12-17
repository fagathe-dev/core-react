import type React from 'react';
import type { FieldBaseProps } from '../form.types';

/** Option proposée par un champ d'autocomplétion (tag, ville, utilisateur…). */
export interface AutocompleteOption {
  /** Identifiant unique, envoyé au formulaire ou à l'API. */
  value: string;
  /** Libellé affiché et cherché (insensible à la casse et aux accents). */
  label: string;
  /** Texte d'aide sous le libellé dans le menu, et infobulle de la pastille (200 caractères conseillés au maximum). */
  description?: string;
  /** Couleur de la pastille (code hexadécimal, ex. couleur d'un tag). */
  color?: string;
  /** Mention courte affichée dans le menu et la pastille (ex. « Nouvel arrivant »). */
  badge?: string;
  /** Option visible mais non sélectionnable. */
  disabled?: boolean;
}

export type AutocompleteSize = 'sm' | 'md' | 'lg';

/** Libellés de l'interface et des annonces vocales (français par défaut, surchargeables). */
export interface AutocompleteLabels {
  empty: string;
  loading: string;
  clear: string;
  results: (count: number) => string;
  remove: (label: string) => string;
  removed: (label: string) => string;
  create: (text: string) => string;
  duplicate: (label: string) => string;
}

export const DEFAULT_AUTOCOMPLETE_LABELS: AutocompleteLabels = {
  empty: 'Aucun résultat',
  loading: 'Recherche…',
  clear: 'Effacer',
  results: (count) =>
    count === 0 ? 'Aucun résultat' : count === 1 ? '1 suggestion' : `${count} suggestions`,
  remove: (label) => `Retirer ${label}`,
  removed: (label) => `${label} retiré`,
  create: (text) => `Ajouter « ${text} »`,
  duplicate: (label) => `${label} est déjà sélectionné`,
};

/** Props communes à `Autocomplete` et `MultiAutocomplete`. */
export interface AutocompleteCommonProps extends FieldBaseProps {
  /** Options proposées. Avec `onSearch`, ce sont les résultats de la recherche distante (pas de filtre local). */
  options: AutocompleteOption[];
  /** Nom du champ dans un formulaire natif (champ caché par valeur sélectionnée). */
  name?: string;
  placeholder?: string;
  disabled?: boolean;
  /** Recherche distante : appelée après `searchDelay` ms sans frappe, dès `minChars` caractères. */
  onSearch?: (query: string) => void;
  /** Délai d'attente de `onSearch` en millisecondes (défaut : 250). */
  searchDelay?: number;
  /** Nombre de caractères avant d'appeler `onSearch` (défaut : 0). */
  minChars?: number;
  /** Recherche en cours : ligne « Recherche… » dans le menu. */
  loading?: boolean;
  /** Filtre local (défaut : `filterAutocompleteOptions`, préfixes d'abord). Ignoré avec `onSearch`. */
  filterOptions?: (options: AutocompleteOption[], query: string) => AutocompleteOption[];
  labels?: Partial<AutocompleteLabels>;
  $size?: AutocompleteSize;
  className?: string;
  style?: React.CSSProperties;
  /** Nom accessible quand il n'y a pas de `label` visible. */
  'aria-label'?: string;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
}
