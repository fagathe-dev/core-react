import { useTheme } from 'styled-components';
import type { BaseComponentProps } from '../../../types';
import { MultiAutocomplete, type AutocompleteOption } from '../Autocomplete';

export interface TagOption {
  id: string;
  label: string;
  color?: string; // Hexcode ex: '#3b82f6'
}

export interface TagInputProps extends Omit<BaseComponentProps, 'children' | 'as'> {
  label?: string;
  value: TagOption[];
  onChange: (tags: TagOption[]) => void;
  suggestions?: TagOption[];
  placeholder?: string;
  allowCreate?: boolean;
  error?: string;
  hint?: string;
}

const toOption = ({ id, label, color }: TagOption): AutocompleteOption => ({ value: id, label, color });

/**
 * Sélecteur de tags historique (base, CMS, open-flow) : API inchangée, rendu et comportement de
 * `MultiAutocomplete` (anneau de focus unique, cases à cocher dans le menu, croix à zone élargie).
 * Pour un nouveau champ, utiliser directement `MultiAutocomplete`.
 */
export const TagInput = ({
  label,
  value,
  onChange,
  suggestions = [],
  placeholder = 'Ajouter un tag…',
  allowCreate = true,
  error,
  hint,
  id,
  className,
  style,
}: TagInputProps) => {
  const theme = useTheme();
  const known = new Map([...suggestions, ...value].map((tag) => [tag.id, tag]));

  return (
    <MultiAutocomplete
      id={id}
      className={className}
      // Pas de marge basse : le TagInput historique n'en avait pas
      style={{ marginBottom: 0, ...style }}
      label={label}
      hint={hint}
      error={error}
      placeholder={placeholder}
      options={suggestions.map(toOption)}
      value={value.map(toOption)}
      allowFreeValue={allowCreate}
      createOption={(text) => ({
        value: text.toLowerCase(),
        label: text,
        color: theme.colors.primary.scale[500],
      })}
      onChange={(next) =>
        onChange(
          next.map(
            (option) =>
              known.get(option.value) ?? { id: option.value, label: option.label, color: option.color },
          ),
        )
      }
    />
  );
};
