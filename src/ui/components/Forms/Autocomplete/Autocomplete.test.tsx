import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { renderWithTheme } from '../../../../testing/renderWithTheme';
import { Autocomplete } from './Autocomplete';
import type { AutocompleteOption } from './autocomplete.types';

const CITIES: AutocompleteOption[] = [
  { value: '75056', label: 'Paris', description: 'Île-de-France' },
  { value: '69123', label: 'Lyon' },
  { value: '13055', label: 'Marseille' },
  { value: '06088', label: 'Nice', disabled: true },
  { value: '31555', label: 'Toulouse' },
  { value: '45234', label: 'Orléans' },
];

const StrictCity = ({
  initial = null,
  onChange = vi.fn(),
}: {
  initial?: AutocompleteOption | null;
  onChange?: (option: AutocompleteOption | null) => void;
}) => {
  const [city, setCity] = useState<AutocompleteOption | null>(initial);
  return (
    <>
      <Autocomplete
        label="Ville"
        hint="Choisissez une ville de la liste"
        name="city"
        options={CITIES}
        value={city}
        onChange={(next) => {
          setCity(next);
          onChange(next);
        }}
      />
      <button type="button">Après</button>
    </>
  );
};

const FreeSearch = ({
  onChange = vi.fn(),
}: {
  onChange?: (value: string, option: AutocompleteOption | null) => void;
}) => {
  const [text, setText] = useState('');
  return (
    <Autocomplete
      label="Recherche"
      allowFreeValue
      options={CITIES}
      value={text}
      onChange={(next, option) => {
        setText(next);
        onChange(next, option);
      }}
    />
  );
};

describe('Autocomplete — choix obligatoire', () => {
  it('expose un combobox relié à sa liste, à son libellé et à son aide', () => {
    renderWithTheme(<StrictCity />);
    const input = screen.getByRole('combobox', { name: 'Ville' });

    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(input).toHaveAccessibleDescription('Choisissez une ville de la liste');
    expect(input.getAttribute('aria-controls')).toBe(screen.getByRole('listbox', { hidden: true }).id);
  });

  it('filtre sans accents, surligne la correspondance et choisit la première option avec Entrée', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = renderWithTheme(<StrictCity onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: 'Ville' });

    await user.type(input, 'orle');
    const option = screen.getByRole('option', { name: 'Orléans' });
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(input).toHaveAttribute('aria-activedescendant', option.id);
    expect(option.querySelector('mark')).toHaveTextContent('Orlé');

    await user.keyboard('{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(CITIES[5]);
    expect(input).toHaveValue('Orléans');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(container.querySelector('input[type="hidden"][name="city"]')).toHaveValue('45234');
  });

  it('n’ouvre le menu qu’à la saisie, puis le parcourt aux flèches en sautant les options désactivées', async () => {
    const user = userEvent.setup();
    renderWithTheme(<StrictCity />);
    const input = screen.getByRole('combobox', { name: 'Ville' });

    await user.click(input);
    await user.keyboard('{ArrowDown}');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: /suggestions/ })).not.toBeInTheDocument();

    await user.type(input, 'e');
    expect(input).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Marseille' }).id,
    );
    await user.keyboard('{ArrowDown}');
    expect(input).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Toulouse' }).id,
    );

    await user.keyboard('{Escape}');
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('annule une saisie non validée en quittant le champ', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<StrictCity initial={CITIES[0]} onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: 'Ville' });

    await user.clear(input);
    await user.type(input, 'xyz');
    // Dans le menu et dans la région d'annonce
    expect(screen.getAllByText('Aucun résultat')).toHaveLength(2);

    await user.tab();
    expect(input).toHaveValue('Paris');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('retient l’option au libellé identique, et vide la valeur quand le champ est vidé', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<StrictCity onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: 'Ville' });

    await user.type(input, 'lyon');
    await user.tab();
    expect(onChange).toHaveBeenLastCalledWith(CITIES[1]);
    expect(input).toHaveValue('Lyon');

    await user.clear(input);
    await user.tab();
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(input).toHaveValue('');
  });

  it('choisit une option à la souris et l’efface avec le bouton dédié', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<StrictCity onChange={onChange} />);

    await user.type(screen.getByRole('combobox', { name: 'Ville' }), 'mar');
    await user.click(screen.getByRole('option', { name: 'Marseille' }));
    expect(onChange).toHaveBeenLastCalledWith(CITIES[2]);

    await user.click(screen.getByRole('button', { name: 'Effacer' }));
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(screen.getByRole('combobox', { name: 'Ville' })).toHaveFocus();
  });
});

describe('Autocomplete — saisie libre', () => {
  it('garde le texte saisi et propose des suggestions sans en imposer', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    renderWithTheme(<FreeSearch onChange={onChange} />);
    const input = screen.getByRole('combobox', { name: 'Recherche' });

    await user.type(input, 'lyo');
    expect(onChange).toHaveBeenLastCalledWith('lyo', null);
    expect(screen.getByRole('option', { name: 'Lyon' })).toBeInTheDocument();
    expect(input).not.toHaveAttribute('aria-activedescendant');

    await user.keyboard('{ArrowDown}{Enter}');
    expect(onChange).toHaveBeenLastCalledWith('Lyon', CITIES[1]);
    expect(input).toHaveValue('Lyon');
  });

  it('n’affiche pas « Aucun résultat » et efface la recherche avec Échap', async () => {
    const user = userEvent.setup();
    renderWithTheme(<FreeSearch />);
    const input = screen.getByRole('combobox', { name: 'Recherche' });

    await user.type(input, 'xyz');
    expect(screen.queryByText('Aucun résultat')).not.toBeInTheDocument();
    expect(input).toHaveAttribute('aria-expanded', 'false');

    await user.keyboard('{Escape}');
    expect(input).toHaveValue('');
  });
});

describe('Autocomplete — recherche distante', () => {
  it('appelle onSearch après la frappe, à partir de minChars, sans filtrer localement', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    const Remote = () => {
      const [user_, setUser] = useState<AutocompleteOption | null>(null);
      return (
        <Autocomplete
          label="Utilisateur"
          options={[{ value: '1', label: 'Ada Lovelace', description: 'ada@example.org' }]}
          value={user_}
          onChange={setUser}
          onSearch={onSearch}
          searchDelay={0}
          minChars={2}
          loading
        />
      );
    };
    renderWithTheme(<Remote />);

    await user.type(screen.getByRole('combobox', { name: 'Utilisateur' }), 'xy');
    await waitFor(() => expect(onSearch).toHaveBeenCalledWith('xy'));
    expect(onSearch).not.toHaveBeenCalledWith('x');
    expect(screen.getByRole('option', { name: /Ada Lovelace/ })).toBeInTheDocument();
    expect(screen.getAllByText('Recherche…')).toHaveLength(2);
  });
});
