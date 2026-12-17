import { forwardRef, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type React from 'react';
import { mergeRefs } from 'core-react';
import { Icon } from 'core-react/icons';
import { HelperText } from '../HelperText';
import { Label } from '../Label';
import {
  DEFAULT_AUTOCOMPLETE_LABELS,
  type AutocompleteCommonProps,
  type AutocompleteOption,
} from './autocomplete.types';
import { AutocompleteMenu, type AutocompleteMenuItem } from './AutocompleteMenu';
import {
  Anchor,
  Chip,
  ChipLabel,
  ChipRemove,
  ColorDot,
  Control,
  ControlInput,
  FieldWrapper,
  ItemBadge,
  VisuallyHidden,
} from './autocompleteStyles';
import {
  filterAutocompleteOptions,
  isSameText,
  nextEnabledIndex,
  splitFreeValues,
} from './autocompleteUtils';
import { useRemoteSearch } from './useRemoteSearch';

export interface MultiAutocompleteProps extends AutocompleteCommonProps {
  /** Options sélectionnées, affichées en pastilles. */
  value: AutocompleteOption[];
  onChange: (value: AutocompleteOption[]) => void;
  /** Autorise l'ajout d'une valeur hors des options (Entrée, séparateur, collage). */
  allowFreeValue?: boolean;
  /** Option créée pour une valeur libre (défaut : `{ value: texte, label: texte }`). */
  createOption?: (text: string) => AutocompleteOption;
  /** Valide une valeur libre : message d'erreur, ou `null` si elle est acceptée. */
  validateFreeValue?: (text: string) => string | null;
  /** Touches qui valident une valeur libre (défaut : `['Enter', ',']`). */
  separators?: string[];
}

const DEFAULT_SEPARATORS = ['Enter', ','];
const defaultCreateOption = (text: string): AutocompleteOption => ({ value: text, label: text });

/** Où rendre le focus après le retrait d'une pastille : index de pastille, ou le champ texte. */
type PendingFocus = number | 'input' | null;

/**
 * Sélection multiple à pastilles : chaque option se coche et se décoche comme un `input[type=checkbox]`
 * (le menu reste ouvert), chaque pastille se retire par sa croix.
 *
 * Clavier : flèches haut/bas (options), Entrée (cocher), Retour arrière dans le champ vide (retire la
 * dernière pastille), flèche gauche (passe sur les pastilles, puis Suppr ou Retour arrière pour retirer).
 * Avec `allowFreeValue`, Entrée ou un séparateur ajoute le texte saisi (après `validateFreeValue`).
 * Équivalent Design System : `.autocomplete.autocomplete-multiple` (`select[multiple][data-ds-autocomplete]`).
 */
export const MultiAutocomplete = forwardRef<HTMLInputElement, MultiAutocompleteProps>(
  (
    {
      options,
      value,
      onChange,
      allowFreeValue = false,
      createOption = defaultCreateOption,
      validateFreeValue,
      separators = DEFAULT_SEPARATORS,
      label,
      error,
      hint,
      required,
      id: customId,
      name,
      placeholder,
      disabled = false,
      onSearch,
      searchDelay = 250,
      minChars = 0,
      loading = false,
      filterOptions = filterAutocompleteOptions,
      labels: customLabels,
      $size = 'md',
      className,
      style,
      onFocus,
      onBlur,
      'aria-label': ariaLabel,
    },
    forwardedRef,
  ) => {
    const labels = { ...DEFAULT_AUTOCOMPLETE_LABELS, ...customLabels };
    const generatedId = useId();
    const id = customId || generatedId;
    const listboxId = `${id}-listbox`;
    const labelId = `${id}-label`;
    const helperId = `${id}-helper`;
    const optionId = useCallback((index: number) => `${id}-option-${index}`, [id]);

    const inputRef = useRef<HTMLInputElement>(null);
    const setInputRef = useMemo(() => mergeRefs(inputRef, forwardedRef), [forwardedRef]);
    const chipRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const pendingFocus = useRef<PendingFocus>(null);

    const [query, setQuery] = useState('');
    const [typed, setTyped] = useState('');
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [autoHighlight, setAutoHighlight] = useState(false);
    const [freeError, setFreeError] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState('');

    useRemoteSearch(typed, { onSearch, delay: searchDelay, minChars });

    // Focus rendu après le retrait d'une pastille (la liste vient du parent : on attend le nouveau rendu)
    useEffect(() => {
      const target = pendingFocus.current;
      if (target === null) return;
      pendingFocus.current = null;
      const chip = typeof target === 'number' ? chipRefs.current[target] : null;
      (chip ?? inputRef.current)?.focus();
    }, [value]);

    const isSelected = (option: AutocompleteOption) => value.some((item) => item.value === option.value);

    const filtered = useMemo(
      () => (onSearch ? options : filterOptions(options, query)),
      [onSearch, options, filterOptions, query],
    );
    const trimmed = query.trim();
    const freeCandidate =
      allowFreeValue &&
      trimmed !== '' &&
      !validateFreeValue?.(trimmed) &&
      !filtered.some((option) => isSameText(option.label, trimmed)) &&
      !value.some((item) => isSameText(item.label, trimmed));

    const items: AutocompleteMenuItem[] = filtered.map((option) => ({
      key: option.value,
      option,
      selected: isSelected(option),
    }));
    if (freeCandidate) {
      items.push({
        key: '__create__',
        option: { value: trimmed, label: trimmed },
        selected: false,
        create: true,
      });
    }
    const disabledFlags = items.map((item) => Boolean(item.option.disabled));
    const currentActive =
      activeIndex >= 0 && activeIndex < items.length
        ? activeIndex
        : autoHighlight
          ? nextEnabledIndex(disabledFlags, -1, 1)
          : -1;
    const showEmpty = trimmed !== '';
    // Le menu ne s'affiche que pendant la saisie : jamais au clic ni au focus d'un champ vide
    const panelOpen = open && !disabled && trimmed !== '' && (items.length > 0 || loading || showEmpty);

    const resetQuery = () => {
      setQuery('');
      setActiveIndex(-1);
      setAutoHighlight(false);
    };

    const openMenu = (step?: 1 | -1) => {
      setOpen(true);
      setAutoHighlight(false);
      setActiveIndex(step ? nextEnabledIndex(disabledFlags, -1, step) : -1);
    };

    const closeMenu = () => {
      setOpen(false);
      setActiveIndex(-1);
      setAutoHighlight(false);
    };

    const removeAt = (index: number, focus: PendingFocus) => {
      const removed = value[index];
      if (!removed) return;
      pendingFocus.current = focus;
      setAnnouncement(labels.removed(removed.label));
      onChange(value.filter((_, itemIndex) => itemIndex !== index));
    };

    /** Coche ou décoche. Au clavier, la recherche est vidée pour le tag suivant ; à la souris, elle reste pour en cocher d'autres. */
    const toggle = (option: AutocompleteOption, clearQuery: boolean) => {
      if (isSelected(option)) {
        setAnnouncement(labels.removed(option.label));
        onChange(value.filter((item) => item.value !== option.value));
      } else {
        setAnnouncement('');
        onChange([...value, option]);
      }
      if (clearQuery) resetQuery();
    };

    /**
     * Ajoute des valeurs libres en un seul `onChange`. Une option existante de même libellé est reprise
     * telle quelle ; la première valeur refusée reste dans le champ avec son message d'erreur.
     */
    const addFreeValues = (texts: string[]): boolean => {
      const next = [...value];
      let rejected: { text: string; message: string } | null = null;
      let duplicate: string | null = null;

      for (const text of texts) {
        const message = validateFreeValue?.(text) ?? null;
        if (message) {
          rejected ??= { text, message };
          continue;
        }
        const existing = next.find((item) => isSameText(item.label, text) || item.value === text);
        if (existing) {
          duplicate = existing.label;
          continue;
        }
        next.push(options.find((option) => isSameText(option.label, text)) ?? createOption(text));
      }

      if (next.length !== value.length) onChange(next);
      setAnnouncement(duplicate ? labels.duplicate(duplicate) : '');
      if (rejected) {
        setQuery(rejected.text);
        setFreeError(rejected.message);
        return false;
      }
      setFreeError(null);
      resetQuery();
      return true;
    };

    const pick = (index: number, clearQuery = true) => {
      const item = items[index];
      if (!item || item.option.disabled) return;
      if (item.create) addFreeValues([item.option.label]);
      else toggle(item.option, clearQuery);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const next = event.target.value;
      setQuery(next);
      setTyped(next);
      setFreeError(null);
      setAnnouncement('');
      setOpen(true);
      setActiveIndex(-1);
      setAutoHighlight(next.trim() !== '');
    };

    const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
      if (!allowFreeValue) return;
      const parts = splitFreeValues(event.clipboardData.getData('text'), separators);
      if (parts.length < 2) return;
      event.preventDefault();
      addFreeValues(parts);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      const input = event.currentTarget;

      if (
        allowFreeValue &&
        separators.includes(event.key) &&
        !(event.key === 'Enter' && currentActive >= 0)
      ) {
        if (trimmed !== '') {
          event.preventDefault();
          addFreeValues([trimmed]);
          return;
        }
        if (event.key !== 'Enter') {
          event.preventDefault();
          return;
        }
      }

      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowUp': {
          event.preventDefault();
          const step = event.key === 'ArrowDown' ? 1 : -1;
          if (!panelOpen) {
            openMenu(step);
            return;
          }
          setAutoHighlight(false);
          setActiveIndex(nextEnabledIndex(disabledFlags, currentActive, step));
          return;
        }
        case 'Enter':
          if (panelOpen && currentActive >= 0) {
            event.preventDefault();
            pick(currentActive);
          } else if (trimmed !== '') {
            // Texte sans correspondance : on n'envoie pas le formulaire
            event.preventDefault();
          }
          return;
        case 'Backspace':
          if (query === '' && value.length > 0) {
            event.preventDefault();
            removeAt(value.length - 1, 'input');
          }
          return;
        case 'ArrowLeft':
          if (input.selectionStart === 0 && input.selectionEnd === 0 && value.length > 0) {
            event.preventDefault();
            closeMenu();
            chipRefs.current[value.length - 1]?.focus();
          }
          return;
        case 'Escape':
          if (panelOpen) {
            event.preventDefault();
            event.stopPropagation();
            closeMenu();
          } else if (query !== '') {
            event.preventDefault();
            event.stopPropagation();
            resetQuery();
            setFreeError(null);
          }
          return;
        case 'Tab':
          if (panelOpen) closeMenu();
          return;
      }
    };

    /** Navigation entre les croix des pastilles (hors tabulation) : flèches, Suppr / Retour arrière, Échap. */
    const handleChipKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          chipRefs.current[Math.max(0, index - 1)]?.focus();
          return;
        case 'ArrowRight':
          event.preventDefault();
          (chipRefs.current[index + 1] ?? inputRef.current)?.focus();
          return;
        case 'Backspace':
        case 'Delete':
          event.preventDefault();
          removeAt(index, index > 0 ? index - 1 : value.length > 1 ? 0 : 'input');
          return;
        case 'Escape':
          event.preventDefault();
          inputRef.current?.focus();
          return;
      }
    };

    const handleControlMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
      if (disabled) return;
      const target = event.target as HTMLElement;
      if (target.closest('button, input')) return;
      event.preventDefault();
      inputRef.current?.focus();
    };

    const shownError = error ?? freeError;
    const status =
      announcement || (panelOpen ? (loading ? labels.loading : labels.results(items.length)) : '');

    return (
      <FieldWrapper className={className} style={style}>
        {label && (
          <Label id={labelId} htmlFor={id} $required={required}>
            {label}
          </Label>
        )}
        <Anchor>
          <Control
            $size={$size}
            $invalid={Boolean(shownError)}
            $disabled={disabled}
            onMouseDown={handleControlMouseDown}
          >
            {value.map((item, index) => (
              <Chip key={item.value} title={item.description}>
                {item.color && <ColorDot aria-hidden="true" style={{ backgroundColor: item.color }} />}
                <ChipLabel>{item.label}</ChipLabel>
                {item.badge && <ItemBadge>{item.badge}</ItemBadge>}
                {!disabled && (
                  <ChipRemove
                    ref={(node) => {
                      chipRefs.current[index] = node;
                    }}
                    type="button"
                    tabIndex={-1}
                    aria-label={labels.remove(item.label)}
                    onClick={() => removeAt(index, 'input')}
                    onKeyDown={(event) => handleChipKeyDown(event, index)}
                  >
                    <Icon name="close" size={14} />
                  </ChipRemove>
                )}
              </Chip>
            ))}
            <ControlInput
              ref={setInputRef}
              id={id}
              type="text"
              value={query}
              placeholder={value.length === 0 ? placeholder : undefined}
              disabled={disabled}
              aria-required={required || undefined}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={panelOpen}
              aria-controls={listboxId}
              aria-activedescendant={panelOpen && currentActive >= 0 ? optionId(currentActive) : undefined}
              aria-invalid={shownError ? true : undefined}
              aria-describedby={shownError || hint ? helperId : undefined}
              aria-label={label ? undefined : ariaLabel}
              autoComplete="off"
              spellCheck={false}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              onFocus={onFocus}
              onBlur={(event) => {
                closeMenu();
                onBlur?.(event);
              }}
            />
          </Control>
          {name &&
            value.map((item) => <input key={item.value} type="hidden" name={name} value={item.value} />)}
          <AutocompleteMenu
            open={panelOpen}
            listboxId={listboxId}
            labelledBy={label ? labelId : undefined}
            ariaLabel={ariaLabel}
            items={items}
            activeIndex={currentActive}
            optionId={optionId}
            query={query}
            multiple
            loading={loading}
            showEmpty={showEmpty}
            labels={labels}
            onPick={(index) => pick(index, false)}
            onHover={(index) => {
              setAutoHighlight(false);
              setActiveIndex(index);
            }}
          />
        </Anchor>
        {shownError ? (
          <HelperText id={helperId} $state="invalid">
            {shownError}
          </HelperText>
        ) : (
          hint && <HelperText id={helperId}>{hint}</HelperText>
        )}
        <VisuallyHidden role="status" aria-live="polite">
          {status}
        </VisuallyHidden>
      </FieldWrapper>
    );
  },
);

MultiAutocomplete.displayName = 'MultiAutocomplete';
