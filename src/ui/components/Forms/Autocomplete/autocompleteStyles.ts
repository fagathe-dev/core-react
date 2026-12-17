import { css, keyframes, styled } from 'styled-components';
import type { AutocompleteSize } from './autocomplete.types';

/**
 * Styles partagés par `Autocomplete` et `MultiAutocomplete`. Équivalent Design System : `.autocomplete`
 * (`forms/_autocomplete.scss`). Un seul anneau de focus, porté par le conteneur (`:focus-within`) :
 * le champ texte interne n'a ni bordure ni contour.
 */

interface SizeMetrics {
  minHeight: string;
  padding: string;
  item: string;
  font: 'xs' | 'sm' | 'base';
}

/** Hauteur du contrôle, marge interne et hauteur des pastilles : 2 + 2 × padding + item = minHeight. */
const SIZES: Record<AutocompleteSize, SizeMetrics> = {
  sm: { minHeight: '2rem', padding: '0.125rem', item: '1.5rem', font: 'xs' },
  md: { minHeight: '2.5rem', padding: '0.25rem', item: '1.75rem', font: 'sm' },
  lg: { minHeight: '3rem', padding: '0.375rem', item: '2rem', font: 'base' },
};

export const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${({ theme }) => theme.spacing[3]};
`;

/** Positionne le menu sous le contrôle. */
export const Anchor = styled.div`
  position: relative;
`;

export const Control = styled.div<{ $size: AutocompleteSize; $invalid: boolean; $disabled: boolean }>`
  --ac-border: ${({ theme, $invalid }) => ($invalid ? theme.colors.danger.base : theme.colors.border.strong)};
  --ac-focus: ${({ theme, $invalid }) => ($invalid ? theme.colors.danger.base : theme.borders.focusRing.color)};
  --ac-item: ${({ $size }) => SIZES[$size].item};

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  min-height: ${({ $size }) => SIZES[$size].minHeight};
  padding: ${({ $size }) => SIZES[$size].padding};
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid var(--ac-border);
  border-radius: ${({ theme }) => theme.radii.base};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  font-size: ${({ theme, $size }) => theme.typography.sizes[SIZES[$size].font]};
  cursor: text;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    --ac-border: ${({ theme, $invalid }) => ($invalid ? theme.colors.danger.hover : theme.colors.text.body)};
  }

  /* Anneau unique : bordure de 2px (1px + 1px d'ombre, sans décalage) et halo léger */
  &:focus-within {
    --ac-border: var(--ac-focus);
    box-shadow:
      0 0 0 1px var(--ac-focus),
      0 0 0 4px color-mix(in srgb, var(--ac-focus) 20%, transparent);
  }

  ${({ $disabled, theme }) =>
    $disabled &&
    css`
      background-color: ${theme.colors.background.surfaceHover};
      box-shadow: none;
      cursor: not-allowed;
      opacity: 0.7;

      &:hover {
        --ac-border: ${theme.colors.border.strong};
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const ControlInput = styled.input`
  flex: 1 1 6rem;
  min-width: 6rem;
  height: var(--ac-item);
  margin: 0;
  padding: 0 ${({ theme }) => theme.spacing[2]};
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.text.body};
  font: inherit;

  /* L'anneau est porté par le contrôle : aucun contour sur le champ interne (prime sur le :focus-visible global) */
  &:focus,
  &:focus-visible {
    outline: none;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.muted};
    opacity: 1;
  }

  &:disabled {
    cursor: not-allowed;
  }
`;

/** Bouton « effacer » en fin de contrôle (hors tabulation). */
export const ControlButton = styled.button`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--ac-item);
  height: var(--ac-item);
  padding: 0;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.text.muted};
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background.surfaceHover};
    color: ${({ theme }) => theme.colors.text.body};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

// --------------------------------------------------------------------------
// Pastilles (MultiAutocomplete)
// --------------------------------------------------------------------------

export const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1.5]};
  max-width: 100%;
  height: var(--ac-item);
  padding-inline: ${({ theme }) => `${theme.spacing[2.5]} ${theme.spacing[1]}`};
  border-radius: ${({ theme }) => theme.radii.pill};
  background-color: ${({ theme }) => theme.colors.primary.subtle};
  color: ${({ theme }) => theme.colors.primary.dark};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  line-height: 1;
  cursor: default;
`;

export const ChipLabel = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

/** Croix de suppression : cercle de 20px, zone cliquable de 28px (hauteur de la pastille). */
export const ChipRemove = styled.button`
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  padding: 0;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: max(100%, var(--ac-item));
    height: max(100%, var(--ac-item));
    transform: translate(-50%, -50%);
  }

  &:hover {
    background-color: color-mix(in srgb, currentColor 14%, transparent);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.borders.focusRing.color};
    outline-offset: 0;
    background-color: color-mix(in srgb, currentColor 14%, transparent);
  }
`;

/** Pastille de couleur (tag) : liseré pour rester visible sur les couleurs claires. */
export const ColorDot = styled.span`
  flex-shrink: 0;
  width: 0.625rem;
  height: 0.625rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 25%, transparent);
`;

export const ItemBadge = styled.span`
  flex-shrink: 0;
  padding: 0.125rem ${({ theme }) => theme.spacing[1.5]};
  border-radius: ${({ theme }) => theme.radii.pill};
  background-color: ${({ theme }) => theme.colors.tertiary.subtle};
  color: ${({ theme }) => theme.colors.tertiary.dark};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.semibold};
  line-height: 1.2;
  white-space: nowrap;
`;

// --------------------------------------------------------------------------
// Menu des suggestions
// --------------------------------------------------------------------------

const menuIn = keyframes`
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const MenuPanel = styled.div`
  position: absolute;
  top: calc(100% + ${({ theme }) => theme.spacing[1]});
  left: 0;
  right: 0;
  z-index: 1000;
  max-height: 16rem;
  padding: ${({ theme }) => theme.spacing[1]};
  overflow-y: auto;
  background-color: ${({ theme }) => theme.colors.background.surface};
  border: 1px solid ${({ theme }) => theme.colors.border.default};
  border-radius: ${({ theme }) => theme.radii.base};
  box-shadow: ${({ theme }) => theme.shadows.md};
  animation: ${menuIn} 0.15s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Listbox = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const OptionBody = styled.span`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
`;

export const OptionDescription = styled.span`
  display: -webkit-box;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.text.muted};
  font-size: ${({ theme }) => theme.typography.sizes.xs};
  font-weight: ${({ theme }) => theme.typography.weights.regular};
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`;

export const OptionRow = styled.li<{ $active: boolean; $selected: boolean; $disabled: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  min-height: 2.25rem;
  padding: ${({ theme }) => `${theme.spacing[1.5]} ${theme.spacing[2.5]}`};
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ theme }) => theme.colors.text.body};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
  font-weight: ${({ theme, $selected }) =>
    $selected ? theme.typography.weights.semibold : theme.typography.weights.regular};
  cursor: pointer;
  user-select: none;

  /* Option active (clavier ou survol) : fond tonal du rôle primary, bien visible en clair et en sombre */
  ${({ $active, theme }) =>
    $active &&
    css`
      background-color: ${theme.colors.primary.subtle};
      color: ${theme.colors.primary.dark};

      ${OptionDescription} {
        color: inherit;
      }
    `}

  ${({ $disabled }) =>
    $disabled &&
    css`
      cursor: not-allowed;
      opacity: 0.5;
    `}

  mark {
    background: transparent;
    color: inherit;
    font-weight: ${({ theme }) => theme.typography.weights.bold};
  }
`;

/** Case de la sélection multiple : l'option se comporte comme une case à cocher. */
export const OptionCheckbox = styled.span<{ $checked: boolean }>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
  border: 1.5px solid
    ${({ theme, $checked }) => ($checked ? theme.colors.primary.base : theme.colors.border.strong)};
  border-radius: 0.25rem;
  background-color: ${({ theme, $checked }) => ($checked ? theme.colors.primary.base : 'transparent')};
  color: ${({ theme }) => theme.colors.white};
`;

export const OptionCheck = styled.span`
  display: inline-flex;
  flex-shrink: 0;
  margin-left: auto;
  color: ${({ theme }) => theme.colors.primary.base};
`;

export const MenuInfo = styled.p`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  margin: 0;
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[2.5]}`};
  color: ${({ theme }) => theme.colors.text.muted};
  font-size: ${({ theme }) => theme.typography.sizes.sm};
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const Spinner = styled.span`
  display: inline-flex;
  animation: ${spin} 0.8s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 2.4s;
  }
`;

/** Région d'annonce vocale (nombre de suggestions, pastille retirée). */
export const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;
