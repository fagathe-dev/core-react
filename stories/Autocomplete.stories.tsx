import type { Meta, StoryObj } from '@storybook/react-vite';
import { isEmail } from 'core-ts';
import { useEffect, useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Autocomplete, type AutocompleteOption, Flex, MultiAutocomplete } from 'core-react/ui';

const CITIES: AutocompleteOption[] = [
  { value: '75056', label: 'Paris', description: 'Île-de-France · 75' },
  { value: '69123', label: 'Lyon', description: 'Auvergne-Rhône-Alpes · 69' },
  { value: '13055', label: 'Marseille', description: "Provence-Alpes-Côte d'Azur · 13" },
  { value: '31555', label: 'Toulouse', description: 'Occitanie · 31' },
  { value: '06088', label: 'Nice', description: "Provence-Alpes-Côte d'Azur · 06" },
  { value: '44109', label: 'Nantes', description: 'Pays de la Loire · 44' },
  { value: '45234', label: 'Orléans', description: 'Centre-Val de Loire · 45' },
  { value: '17300', label: 'La Rochelle', description: 'Nouvelle-Aquitaine · 17' },
  { value: '35238', label: 'Rennes', description: 'Bretagne · 35', disabled: true },
];

const SEARCHES = [
  'React 19',
  'React Router',
  'Symfony 8',
  'Symfony UX',
  'TypeScript strict',
  'Tailwind CSS',
].map((label) => ({ value: label, label }));

const TAGS: AutocompleteOption[] = [
  {
    value: 'urgent',
    label: 'Urgent',
    color: '#dc2626',
    description: 'À traiter avant la fin de la journée.',
  },
  { value: 'client', label: 'Client', color: '#2563eb', description: 'Demande remontée par un client.' },
  {
    value: 'security',
    label: 'Sécurité',
    color: '#7c3aed',
    description: 'Faille, droit d’accès ou donnée sensible.',
  },
  {
    value: 'validated',
    label: 'Validé',
    color: '#16a34a',
    description: 'Relu et accepté par le Product Owner.',
  },
  { value: 'design', label: 'Design', color: '#facc15', description: 'Maquette ou intégration visuelle.' },
];

const USERS: AutocompleteOption[] = [
  { value: 'u1', label: 'ada', description: 'Ada Lovelace · ada@example.org' },
  { value: 'u2', label: 'alan', description: 'Alan Turing · alan@example.org' },
  { value: 'u3', label: 'grace', description: 'Grace Hopper · grace@example.org' },
  { value: 'u4', label: 'linus', description: 'Linus Torvalds · linus@example.org' },
];

const meta = {
  title: 'Forms/Autocomplete',
  component: Autocomplete,
  parameters: {
    docs: {
      description: {
        component:
          'Champs d’autocomplétion : `Autocomplete` (valeur unique, saisie libre ou choix obligatoire) et `MultiAutocomplete` (pastilles, options cochées comme des cases). Un seul anneau de focus sur le conteneur, bordure ≥ 3:1 en clair et en sombre.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420, minHeight: 340 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj;

/** Choix obligatoire (ville) : la saisie filtre, mais seule une option de la liste est retenue. */
export const StrictChoice: Story = {
  name: 'Choix obligatoire (ville)',
  render: () => {
    const Demo = () => {
      const [city, setCity] = useState<AutocompleteOption | null>(CITIES[0]!);
      return (
        <>
          <Autocomplete
            label="Ville"
            hint="Saisissez puis choisissez une ville de la liste."
            placeholder="Rechercher une ville…"
            options={CITIES}
            value={city}
            onChange={setCity}
          />
          <output data-testid="value">{city?.value ?? '—'}</output>
        </>
      );
    };
    return <Demo />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Ville' });

    await userEvent.clear(input);
    await userEvent.type(input, 'orle');
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByTestId('value')).toHaveTextContent('45234');
    await expect(input).toHaveValue('Orléans');
  },
};

/** Saisie libre (barre de recherche) : les suggestions complètent le texte sans l'imposer. */
export const FreeText: Story = {
  name: 'Saisie libre (recherche)',
  render: () => {
    const Demo = () => {
      const [query, setQuery] = useState('');
      return (
        <>
          <Autocomplete
            label="Rechercher"
            placeholder="Ex. React, Symfony…"
            allowFreeValue
            options={SEARCHES}
            value={query}
            onChange={setQuery}
          />
          <output data-testid="value">{query || '—'}</output>
        </>
      );
    };
    return <Demo />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Rechercher' });

    await userEvent.type(input, 'sym');
    await expect(canvas.getByTestId('value')).toHaveTextContent('sym');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(canvas.getByTestId('value')).toHaveTextContent('Symfony 8');
  },
};

/** Recherche distante simulée (300 ms) : `onSearch` + `loading`, sans filtre local. */
export const RemoteSearch: Story = {
  name: 'Recherche distante (utilisateur)',
  render: () => {
    const Demo = () => {
      const [query, setQuery] = useState<string | null>(null);
      const [results, setResults] = useState<AutocompleteOption[]>([]);
      const [member, setMember] = useState<AutocompleteOption | null>(null);
      const loading = query !== null;

      useEffect(() => {
        if (query === null) return;
        const timer = setTimeout(() => {
          const needle = query.toLowerCase();
          setResults(USERS.filter((u) => `${u.label} ${u.description}`.toLowerCase().includes(needle)));
          setQuery(null);
        }, 300);
        return () => clearTimeout(timer);
      }, [query]);

      return (
        <Autocomplete
          label="Responsable"
          hint="2 caractères minimum : nom d’utilisateur ou e-mail."
          placeholder="Rechercher un utilisateur…"
          options={results}
          value={member}
          onChange={setMember}
          onSearch={setQuery}
          minChars={2}
          loading={loading}
        />
      );
    };
    return <Demo />;
  },
};

/** Référentiel fermé de tags : pastille de couleur, description dans le menu et en infobulle. */
export const MultipleTags: Story = {
  name: 'Multiple : tags (référentiel fermé)',
  render: () => {
    const Demo = () => {
      const [tags, setTags] = useState<AutocompleteOption[]>([TAGS[1]!]);
      return (
        <>
          <MultiAutocomplete
            label="Tags"
            hint="Les tags se créent dans Configuration › Tags."
            placeholder="Ajouter un tag…"
            options={TAGS}
            value={tags}
            onChange={setTags}
          />
          <output data-testid="value">{tags.map((tag) => tag.value).join(',')}</output>
        </>
      );
    };
    return <Demo />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Tags' });

    await userEvent.type(input, 'c');
    await userEvent.click(canvas.getByRole('option', { name: /^Sécurité/ }));
    await expect(canvas.getByTestId('value')).toHaveTextContent('client,security');
    await userEvent.click(canvas.getByRole('option', { name: /^Client/ }));
    await expect(canvas.getByTestId('value')).toHaveTextContent(/^security$/);
  },
};

/** Invitations : comptes existants ou adresse e-mail libre (mention « Nouvel arrivant »). */
export const MultipleInvitations: Story = {
  name: 'Multiple : invitations (saisie libre)',
  render: () => {
    const Demo = () => {
      const [members, setMembers] = useState<AutocompleteOption[]>([USERS[0]!]);
      return (
        <MultiAutocomplete
          label="Inviter des membres"
          hint="Nom d’utilisateur ou adresse e-mail, validée par Entrée ou une virgule. Collez une liste d’adresses."
          placeholder="ada, alan@example.org…"
          options={USERS}
          value={members}
          onChange={setMembers}
          allowFreeValue
          validateFreeValue={(text) => (isEmail(text) ? null : 'Saisissez une adresse e-mail valide.')}
          createOption={(text) => ({ value: text, label: text, badge: 'Nouvel arrivant' })}
        />
      );
    };
    return <Demo />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox', { name: 'Inviter des membres' });

    await userEvent.type(input, 'nouveau@example.org,');
    await expect(canvas.getByText('Nouvel arrivant')).toBeInTheDocument();
    await userEvent.type(input, 'pas-une-adresse{Enter}');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
  },
};

/** Tailles, erreur et état désactivé. */
export const SizesAndStates: Story = {
  name: 'Tailles et états',
  render: () => (
    <Flex $direction="column" $gap="0.25rem">
      <Autocomplete
        label="Petite (sm)"
        $size="sm"
        options={CITIES}
        value={CITIES[1]!}
        onChange={() => undefined}
      />
      <Autocomplete label="Moyenne (md)" options={CITIES} value={CITIES[1]!} onChange={() => undefined} />
      <MultiAutocomplete
        label="Grande (lg)"
        $size="lg"
        options={TAGS}
        value={[TAGS[0]!]}
        onChange={() => undefined}
      />
      <MultiAutocomplete
        label="En erreur"
        error="Choisissez au moins deux tags."
        options={TAGS}
        value={[TAGS[2]!]}
        onChange={() => undefined}
      />
      <Autocomplete
        label="Désactivé"
        disabled
        options={CITIES}
        value={CITIES[0]!}
        onChange={() => undefined}
      />
    </Flex>
  ),
};
