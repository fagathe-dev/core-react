import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { isEmail } from 'core-ts';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { renderWithTheme } from '../../../../testing/renderWithTheme';
import { TagInput, type TagOption } from '../TagInput';
import type { AutocompleteOption } from './autocomplete.types';
import { MultiAutocomplete, type MultiAutocompleteProps } from './MultiAutocomplete';

const TAGS: AutocompleteOption[] = [
  { value: 'photo', label: 'Photographie', color: '#7c3aed', description: 'Prises de vue' },
  { value: 'music', label: 'Musique', color: '#0ea5e9' },
  { value: 'hike', label: 'Randonnée' },
];

const Tags = ({
  initial = [TAGS[0]!],
  onChange = vi.fn(),
  ...props
}: Partial<MultiAutocompleteProps> & { initial?: AutocompleteOption[] }) => {
  const [value, setValue] = useState<AutocompleteOption[]>(initial);
  return (
    <MultiAutocomplete
      label="Tags"
      name="tags[]"
      options={TAGS}
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
};

const Invitations = ({ onChange = vi.fn() }: { onChange?: (value: AutocompleteOption[]) => void }) => (
  <Tags
    label="Inviter des membres"
    initial={[]}
    options={[{ value: 'u1', label: 'ada', description: 'ada@example.org' }]}
    allowFreeValue
    validateFreeValue={(text) => (isEmail(text) ? null : 'Adresse e-mail invalide')}
    createOption={(text) => ({ value: text, label: text, badge: 'Nouvel arrivant' })}
    onChange={onChange}
  />
);

describe('MultiAutocomplete — pastilles et cases à cocher', () => {
  it('affiche la sélection en pastilles retirables, avec champs cachés pour le formulaire', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = renderWithTheme(<Tags onChange={onChange} />);

    expect(
      screen.getByRole('button', { name: 'Retirer Photographie' }).closest('span[title]'),
    ).toHaveAttribute('title', 'Prises de vue');
    expect(container.querySelector('input[type="hidden"][name="tags[]"]')).toHaveValue('photo');

    await user.click(screen.getByRole('button', { name: 'Retirer Photographie' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
    expect(screen.getByRole('combobox', { name: 'Tags' })).toHaveFocus();
    expect(screen.getByRole('status')).toHaveTextContent('Photographie retiré');
  });

  it('coche et décoche les options comme des cases, sans fermer le menu ni vider la recherche', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<Tags onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: 'Tags' });

    await user.click(input);
    expect(input).toHaveAttribute('aria-expanded', 'false');

    await user.type(input, 'i');
    expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true');
    expect(screen.getByRole('option', { name: /^Photographie/ })).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('option', { name: 'Musique' }));
    expect(onChange).toHaveBeenLastCalledWith([TAGS[0], TAGS[1]]);
    expect(screen.getByRole('option', { name: 'Musique' })).toHaveAttribute('aria-selected', 'true');
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(input).toHaveValue('i');

    await user.click(screen.getByRole('option', { name: /^Photographie/ }));
    expect(onChange).toHaveBeenLastCalledWith([TAGS[1]]);
  });

  it('coche au clavier la première correspondance et vide la recherche', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<Tags initial={[]} onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: 'Tags' });

    await user.type(input, 'rando{Enter}');
    expect(onChange).toHaveBeenLastCalledWith([TAGS[2]]);
    expect(input).toHaveValue('');
  });

  it('retire la dernière pastille avec Retour arrière dans le champ vide', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<Tags initial={[TAGS[0]!, TAGS[1]!]} onChange={onChange} />);

    await user.click(screen.getByRole('combobox', { name: 'Tags' }));
    await user.keyboard('{Backspace}');
    expect(onChange).toHaveBeenLastCalledWith([TAGS[0]]);
    expect(screen.getByRole('status')).toHaveTextContent('Musique retiré');
  });

  it('passe sur les pastilles avec la flèche gauche et les retire avec Suppr', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<Tags initial={[TAGS[0]!, TAGS[1]!]} onChange={onChange} />);

    await user.click(screen.getByRole('combobox', { name: 'Tags' }));
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('button', { name: 'Retirer Musique' })).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('button', { name: 'Retirer Photographie' })).toHaveFocus();

    await user.keyboard('{Delete}');
    expect(onChange).toHaveBeenLastCalledWith([TAGS[1]]);
    expect(screen.getByRole('button', { name: 'Retirer Musique' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('combobox', { name: 'Tags' })).toHaveFocus();
  });

  it('référentiel fermé : un texte sans correspondance n’est pas ajouté', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<Tags initial={[]} onChange={onChange} />);

    await user.type(screen.getByRole('combobox', { name: 'Tags' }), 'jazz{Enter},');
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getAllByText('Aucun résultat')).toHaveLength(2);
  });
});

describe('MultiAutocomplete — saisie libre', () => {
  it('ajoute une adresse valide avec la virgule, avec sa mention, et refuse une adresse invalide', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<Invitations onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: 'Inviter des membres' });

    await user.type(input, 'bad{Enter}');
    expect(onChange).not.toHaveBeenCalled();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Adresse e-mail invalide');

    await user.clear(input);
    await user.type(input, 'new@example.org');
    expect(screen.getByRole('option', { name: 'Ajouter « new@example.org »' })).toBeInTheDocument();
    await user.keyboard(',');
    expect(onChange).toHaveBeenLastCalledWith([
      { value: 'new@example.org', label: 'new@example.org', badge: 'Nouvel arrivant' },
    ]);
    expect(screen.getByText('Nouvel arrivant')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  it('ajoute plusieurs adresses collées et garde la première refusée dans le champ', () => {
    const onChange = vi.fn();
    renderWithTheme(<Invitations onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: 'Inviter des membres' });

    fireEvent.paste(input, { clipboardData: { getData: () => 'a@b.fr, nope\nc@d.fr' } });
    expect(onChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ value: 'a@b.fr' }),
      expect.objectContaining({ value: 'c@d.fr' }),
    ]);
    expect(input).toHaveValue('nope');
    expect(screen.getByText('Adresse e-mail invalide')).toBeInTheDocument();
  });

  it('n’ajoute pas deux fois la même valeur', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<Tags allowFreeValue onChange={onChange} />);

    await user.type(screen.getByRole('combobox', { name: 'Tags' }), 'photographie,');
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('status')).toHaveTextContent('Photographie est déjà sélectionné');
  });
});

describe('TagInput (API historique)', () => {
  it('rend les tags d’origine et crée un tag avec Entrée', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const suggestions: TagOption[] = [{ id: 'rando', label: 'Randonnée' }];
    const Legacy = () => {
      const [tags, setTags] = useState<TagOption[]>([{ id: 'photo', label: 'Photographie' }]);
      return (
        <TagInput
          label="Tags"
          value={tags}
          suggestions={suggestions}
          onChange={(next) => {
            setTags(next);
            onChange(next);
          }}
        />
      );
    };
    renderWithTheme(<Legacy />);
    const input = screen.getByRole('combobox', { name: 'Tags' });

    await user.type(input, 'rand{Enter}');
    expect(onChange).toHaveBeenLastCalledWith([{ id: 'photo', label: 'Photographie' }, suggestions[0]]);

    await user.type(input, 'Jazz{Enter}');
    expect(onChange).toHaveBeenLastCalledWith([
      { id: 'photo', label: 'Photographie' },
      suggestions[0],
      expect.objectContaining({ id: 'jazz', label: 'Jazz' }),
    ]);
  });
});
