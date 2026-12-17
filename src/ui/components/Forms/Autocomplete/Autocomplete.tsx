import { forwardRef, useCallback, useId, useMemo, useRef, useState } from 'react';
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
  Control,
  ControlButton,
  ControlInput,
  FieldWrapper,
  VisuallyHidden,
} from './autocompleteStyles';
import { filterAutocompleteOptions, isSameText, nextEnabledIndex } from './autocompleteUtils';
import { useRemoteSearch } from './useRemoteSearch';

/** Saisie libre : la valeur est le texte du champ, les options ne sont que des suggestions. */
export interface AutocompleteFreeProps {
  allowFreeValue: true;
  value: string;
  /** Texte saisi, ou libellé de l'option choisie (fournie en second argument). */
  onChange: (value: string, option: AutocompleteOption | null) => void;
}

/** Choix obligatoire : la valeur est une des options (ville, utilisateur existant…). */
export interface AutocompleteStrictProps {
  allowFreeValue?: false;
  value: AutocompleteOption | null;
  onChange: (option: AutocompleteOption | null) => void;
}

export type AutocompleteProps = AutocompleteCommonProps & (AutocompleteFreeProps | AutocompleteStrictProps);

const preventMouseDown = (event: React.MouseEvent) => event.preventDefault();

/**
 * Champ texte (`input[type=text]`, `role="combobox"`) avec menu de suggestions.
 *
 * - `allowFreeValue` : saisie libre façon barre de recherche, les suggestions complètent le texte.
 * - sinon : choix obligatoire parmi les options. Le texte sert à chercher ; en quittant le champ, il
 *   reprend le libellé de l'option choisie (ou sélectionne l'option dont le libellé est identique).
 *
 * Clavier : flèches (ouvrir, parcourir), Entrée (choisir), Échap (fermer, puis annuler la saisie).
 * Équivalent Design System : `.autocomplete` (`forms/_autocomplete.scss`, `[data-ds-autocomplete]`).
 */
export const Autocomplete = forwardRef<HTMLInputElement, AutocompleteProps>((props, forwardedRef) => {
  const {
    options,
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
  } = props;
  const labels = { ...DEFAULT_AUTOCOMPLETE_LABELS, ...customLabels };
  const generatedId = useId();
  const id = customId || generatedId;
  const listboxId = `${id}-listbox`;
  const labelId = `${id}-label`;
  const helperId = `${id}-helper`;
  const optionId = useCallback((index: number) => `${id}-option-${index}`, [id]);

  const inputRef = useRef<HTMLInputElement>(null);
  const setInputRef = useMemo(() => mergeRefs(inputRef, forwardedRef), [forwardedRef]);

  /** Mode strict : texte en cours de saisie (`null` : le champ affiche le libellé de la valeur). */
  const [draft, setDraft] = useState<string | null>(null);
  const [typed, setTyped] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [autoHighlight, setAutoHighlight] = useState(false);

  const free = props.allowFreeValue === true;
  const selected = props.allowFreeValue === true ? null : props.value;
  const text = props.allowFreeValue === true ? props.value : (draft ?? props.value?.label ?? '');
  const query = free ? text : (draft ?? '');

  useRemoteSearch(typed, { onSearch, delay: searchDelay, minChars });

  const filtered = useMemo(
    () => (onSearch ? options : filterOptions(options, query)),
    [onSearch, options, filterOptions, query],
  );
  const items: AutocompleteMenuItem[] = filtered.map((option) => ({
    key: option.value,
    option,
    selected: selected?.value === option.value,
  }));
  const disabledFlags = items.map((item) => Boolean(item.option.disabled));
  const currentActive =
    activeIndex >= 0 && activeIndex < items.length
      ? activeIndex
      : autoHighlight
        ? nextEnabledIndex(disabledFlags, -1, 1)
        : -1;
  const showEmpty = !free && query.trim() !== '';
  // Le menu ne s'affiche que pendant la saisie : jamais au clic ni au focus d'un champ vide
  const panelOpen = open && !disabled && query.trim() !== '' && (items.length > 0 || loading || showEmpty);

  const commit = (option: AutocompleteOption | null) => {
    if (props.allowFreeValue === true) props.onChange(option ? option.label : '', option);
    else props.onChange(option);
  };

  const openMenu = (step?: 1 | -1) => {
    const selectedIndex = items.findIndex((item) => item.selected);
    setOpen(true);
    setAutoHighlight(false);
    setActiveIndex(
      selectedIndex >= 0 ? selectedIndex : step ? nextEnabledIndex(disabledFlags, -1, step) : -1,
    );
  };

  const closeMenu = () => {
    setOpen(false);
    setActiveIndex(-1);
    setAutoHighlight(false);
  };

  const pick = (index: number) => {
    const item = items[index];
    if (!item || item.option.disabled) return;
    setDraft(null);
    commit(item.option);
    closeMenu();
  };

  /** Mode strict, en quittant le champ : reprend le libellé choisi, vide la valeur ou retient l'option identique. */
  const settleDraft = () => {
    if (props.allowFreeValue === true || draft === null) return;
    const typedText = draft.trim();
    setDraft(null);
    if (typedText === '') {
      if (props.value) props.onChange(null);
      return;
    }
    const exact = items.find((item) => !item.option.disabled && isSameText(item.option.label, typedText));
    if (exact && exact.option.value !== props.value?.value) props.onChange(exact.option);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    setTyped(next);
    setOpen(true);
    setActiveIndex(-1);
    setAutoHighlight(!free && next.trim() !== '');
    if (props.allowFreeValue === true) props.onChange(next, null);
    else setDraft(next);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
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
        } else if (panelOpen) {
          closeMenu();
        }
        return;
      case 'Escape':
        if (panelOpen) {
          event.preventDefault();
          event.stopPropagation();
          closeMenu();
        } else if (props.allowFreeValue === true ? props.value !== '' : draft !== null) {
          // Menu fermé : efface la recherche libre, ou annule la saisie en cours du mode strict
          event.preventDefault();
          event.stopPropagation();
          if (props.allowFreeValue === true) props.onChange('', null);
          else setDraft(null);
        }
        return;
      case 'Tab':
        if (panelOpen) closeMenu();
        return;
    }
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    closeMenu();
    settleDraft();
    onBlur?.(event);
  };

  const handleControlMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || event.target !== event.currentTarget) return;
    event.preventDefault();
    inputRef.current?.focus();
  };

  const clear = () => {
    setDraft(null);
    commit(null);
    closeMenu();
    inputRef.current?.focus();
  };

  const status = panelOpen ? (loading ? labels.loading : labels.results(items.length)) : '';
  const hiddenValue = props.allowFreeValue === true ? '' : (props.value?.value ?? '');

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
          $invalid={Boolean(error)}
          $disabled={disabled}
          onMouseDown={handleControlMouseDown}
        >
          <ControlInput
            ref={setInputRef}
            id={id}
            type="text"
            name={free ? name : undefined}
            value={text}
            placeholder={placeholder}
            disabled={disabled}
            required={free ? required : undefined}
            aria-required={required || undefined}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={panelOpen}
            aria-controls={listboxId}
            aria-activedescendant={panelOpen && currentActive >= 0 ? optionId(currentActive) : undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? helperId : undefined}
            aria-label={label ? undefined : props['aria-label']}
            autoComplete="off"
            spellCheck={false}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={onFocus}
            onBlur={handleBlur}
          />
          {!disabled && text !== '' && (
            <ControlButton
              type="button"
              tabIndex={-1}
              aria-label={labels.clear}
              onMouseDown={preventMouseDown}
              onClick={clear}
            >
              <Icon name="close" size={16} />
            </ControlButton>
          )}
        </Control>
        {!free && name && <input type="hidden" name={name} value={hiddenValue} />}
        <AutocompleteMenu
          open={panelOpen}
          listboxId={listboxId}
          labelledBy={label ? labelId : undefined}
          ariaLabel={props['aria-label']}
          items={items}
          activeIndex={currentActive}
          optionId={optionId}
          query={query}
          multiple={false}
          loading={loading}
          showEmpty={showEmpty}
          labels={labels}
          onPick={pick}
          onHover={(index) => {
            setAutoHighlight(false);
            setActiveIndex(index);
          }}
        />
      </Anchor>
      {error ? (
        <HelperText id={helperId} $state="invalid">
          {error}
        </HelperText>
      ) : (
        hint && <HelperText id={helperId}>{hint}</HelperText>
      )}
      <VisuallyHidden role="status" aria-live="polite">
        {status}
      </VisuallyHidden>
    </FieldWrapper>
  );
});

Autocomplete.displayName = 'Autocomplete';
