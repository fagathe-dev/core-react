import { Fragment, useEffect } from 'react';
import { Icon } from 'core-react/icons';
import type { AutocompleteLabels, AutocompleteOption } from './autocomplete.types';
import { highlightMatch } from './autocompleteUtils';
import {
  ColorDot,
  ItemBadge,
  Listbox,
  MenuInfo,
  MenuPanel,
  OptionBody,
  OptionCheck,
  OptionCheckbox,
  OptionDescription,
  OptionRow,
  Spinner,
} from './autocompleteStyles';

export interface AutocompleteMenuItem {
  key: string;
  option: AutocompleteOption;
  selected: boolean;
  /** Ligne « Ajouter « … » » de la saisie libre : `option.label` porte le texte saisi. */
  create?: boolean;
}

interface AutocompleteMenuProps {
  open: boolean;
  listboxId: string;
  labelledBy?: string;
  ariaLabel?: string;
  items: AutocompleteMenuItem[];
  activeIndex: number;
  optionId: (index: number) => string;
  query: string;
  multiple: boolean;
  loading: boolean;
  showEmpty: boolean;
  labels: AutocompleteLabels;
  onPick: (index: number) => void;
  onHover: (index: number) => void;
}

/**
 * Menu des suggestions (`role="listbox"`), commun aux deux champs. Le focus reste dans le champ texte :
 * l'option active est désignée par `aria-activedescendant`, et `mousedown` est annulé pour ne pas le perdre.
 */
export const AutocompleteMenu = ({
  open,
  listboxId,
  labelledBy,
  ariaLabel,
  items,
  activeIndex,
  optionId,
  query,
  multiple,
  loading,
  showEmpty,
  labels,
  onPick,
  onHover,
}: AutocompleteMenuProps) => {
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    document.getElementById(optionId(activeIndex))?.scrollIntoView?.({ block: 'nearest' });
  }, [open, activeIndex, optionId]);

  return (
    <MenuPanel hidden={!open} onMouseDown={(event) => event.preventDefault()}>
      <Listbox
        id={listboxId}
        role="listbox"
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : ariaLabel}
        aria-multiselectable={multiple || undefined}
      >
        {items.map((item, index) => {
          const { option } = item;
          const disabled = Boolean(option.disabled);
          return (
            <OptionRow
              key={item.key}
              id={optionId(index)}
              role="option"
              aria-selected={item.selected}
              aria-disabled={disabled || undefined}
              $active={index === activeIndex}
              $selected={item.selected}
              $disabled={disabled}
              onMouseMove={() => {
                if (!disabled && index !== activeIndex) onHover(index);
              }}
              onClick={() => {
                if (!disabled) onPick(index);
              }}
            >
              {multiple && !item.create && (
                <OptionCheckbox $checked={item.selected} aria-hidden="true">
                  {item.selected && <Icon name="check" size={12} />}
                </OptionCheckbox>
              )}
              {item.create && <Icon name="plus" size={16} />}
              {option.color && <ColorDot aria-hidden="true" style={{ backgroundColor: option.color }} />}
              <OptionBody>
                <span>
                  {item.create
                    ? labels.create(option.label)
                    : highlightMatch(option.label, query).map((part, partIndex) =>
                        part.match ? (
                          <mark key={partIndex}>{part.text}</mark>
                        ) : (
                          <Fragment key={partIndex}>{part.text}</Fragment>
                        ),
                      )}
                </span>
                {option.description && <OptionDescription>{option.description}</OptionDescription>}
              </OptionBody>
              {option.badge && <ItemBadge>{option.badge}</ItemBadge>}
              {!multiple && item.selected && (
                <OptionCheck aria-hidden="true">
                  <Icon name="check" size={18} />
                </OptionCheck>
              )}
            </OptionRow>
          );
        })}
      </Listbox>
      {loading && (
        <MenuInfo>
          <Spinner aria-hidden="true">
            <Icon name="loading" size={16} />
          </Spinner>
          {labels.loading}
        </MenuInfo>
      )}
      {!loading && showEmpty && items.length === 0 && <MenuInfo>{labels.empty}</MenuInfo>}
    </MenuPanel>
  );
};
