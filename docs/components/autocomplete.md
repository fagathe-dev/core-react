# Autocomplete et MultiAutocomplete

Deux champs d'autocomplétion accessibles (motif *combobox* WAI-ARIA), compatibles clair / sombre et SSR :

| Composant | Valeur | Usage |
| :--- | :--- | :--- |
| `Autocomplete` + `allowFreeValue` | `string` (texte saisi) | Barre de recherche : les options ne sont que des suggestions. |
| `Autocomplete` (défaut) | `AutocompleteOption \| null` | Choix obligatoire dans une liste : ville, utilisateur existant… |
| `MultiAutocomplete` | `AutocompleteOption[]` | Pastilles retirables ; chaque option se coche comme un `input[type=checkbox]`. Saisie libre possible (`allowFreeValue`). |

```tsx
import { Autocomplete, MultiAutocomplete, type AutocompleteOption } from 'core-react/ui';
```

Équivalent Design System : `.autocomplete` (`forms/_autocomplete.scss`), activé par `data-ds-autocomplete`
(page `forms/autocomplete`). Vitrine Storybook : **Forms/Autocomplete**.

---

## 1. Option (`AutocompleteOption`)

```ts
interface AutocompleteOption {
  value: string;        // identifiant envoyé au formulaire / à l'API
  label: string;        // libellé affiché et cherché
  description?: string; // sous le libellé dans le menu, infobulle de la pastille (200 car. conseillés)
  color?: string;       // pastille de couleur (hex), ex. couleur d'un tag
  badge?: string;       // mention courte, ex. « Nouvel arrivant »
  disabled?: boolean;   // visible, non sélectionnable
}
```

La recherche locale (`filterAutocompleteOptions`) ignore la casse et les accents (`sanitize` de core-ts) :
« orle » trouve « Orléans ». Les libellés qui **commencent** par la saisie passent devant, puis ceux dont un
mot commence par elle. La correspondance est en gras dans le menu (`highlightMatch`).

---

## 2. Autocomplete (valeur unique)

### Choix obligatoire

```tsx
const [city, setCity] = useState<AutocompleteOption | null>(null);

<Autocomplete label="Ville" name="city" options={cities} value={city} onChange={setCity} />
```

- Le texte saisi sert à chercher. En quittant le champ, il reprend le libellé de l'option choisie ;
  un texte identique à une option (« lyon ») la sélectionne ; un champ vidé remet la valeur à `null`.
- **Pas de chevron** : le menu n'apparaît que pendant la saisie (ni au clic, ni au focus d'un champ vide).
- Bouton « Effacer » (hors tabulation) dès que le champ contient du texte.
- `name` : champ caché `value={option.value}` pour un formulaire natif.

### Saisie libre

```tsx
const [query, setQuery] = useState('');

<Autocomplete label="Rechercher" allowFreeValue options={suggestions} value={query} onChange={setQuery} />
```

- `onChange(texte, option | null)` à chaque frappe ; choisir une suggestion donne son libellé et l'option.
- Aucune option n'est mise en avant : Entrée garde le texte (et envoie le formulaire, comme une recherche).
- Échap, menu fermé : efface la recherche.

---

## 3. MultiAutocomplete (pastilles)

### Référentiel fermé (tags)

```tsx
const [tags, setTags] = useState<AutocompleteOption[]>([]);

<MultiAutocomplete label="Tags" name="tags[]" options={workspaceTags} value={tags} onChange={setTags} />
```

- Le menu s'ouvre à la saisie. Cliquer une option la coche ou la décoche (`aria-multiselectable`, `aria-selected`)
  et garde la recherche pour en cocher d'autres ; `Entrée` coche et vide la recherche pour le tag suivant.
- Pastille : couleur, libellé, mention, croix de 20 px dont la zone cliquable couvre la hauteur de la pastille.
- `name` : un champ caché par valeur.

### Saisie libre (invitations)

```tsx
import { isEmail } from 'core-ts';

<MultiAutocomplete
  label="Inviter des membres"
  options={users}
  value={members}
  onChange={setMembers}
  onSearch={searchUsers}
  minChars={2}
  loading={isFetching}
  allowFreeValue
  validateFreeValue={(text) => (isEmail(text) ? null : 'Saisissez une adresse e-mail valide.')}
  createOption={(email) => ({ value: email, label: email, badge: 'Nouvel arrivant' })}
/>
```

- Entrée ou une virgule (`separators`, défaut `['Enter', ',']`) ajoute le texte ; une ligne
  « Ajouter « … » » apparaît dans le menu quand il est valide.
- Une valeur refusée reste dans le champ avec le message de `validateFreeValue` (`aria-invalid`).
- Coller « a@b.fr, c@d.fr » ajoute chaque adresse en une fois ; un doublon est ignoré et annoncé.
- Un texte identique à une option existante reprend l'option (pas de doublon « musique » / « Musique »).

---

## 4. Props communes

| Prop | Type | Défaut | Rôle |
| :--- | :--- | :--- | :--- |
| `options` | `AutocompleteOption[]` | — | Options, ou résultats de la recherche distante. |
| `label`, `hint`, `error`, `required`, `id` | `FieldBaseProps` | — | Comme `TextField` (aide et erreur reliées par `aria-describedby`). |
| `name` | `string` | — | Champ(s) caché(s) pour un formulaire natif. |
| `placeholder` | `string` | — | Masqué dès qu'une pastille est présente. |
| `disabled` | `boolean` | `false` | — |
| `onSearch` | `(query) => void` | — | Recherche distante, appelée à la frappe uniquement ; désactive le filtre local. |
| `searchDelay` / `minChars` | `number` | `250` / `0` | Attente et longueur minimale avant `onSearch`. |
| `loading` | `boolean` | `false` | Ligne « Recherche… » dans le menu. |
| `filterOptions` | `(options, query) => options` | `filterAutocompleteOptions` | Filtre local personnalisé. |
| `labels` | `Partial<AutocompleteLabels>` | FR | Libellés et annonces (`empty`, `loading`, `clear`, `results`, `remove`, `removed`, `create`, `duplicate`). |
| `$size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Hauteur 32 / 40 / 48 px. |
| `aria-label` | `string` | — | Nom accessible sans `label` visible. |
| `onFocus` / `onBlur` | handlers | — | Pour `react-hook-form` (`Controller`). La `ref` cible le champ texte. |

`MultiAutocomplete` ajoute `allowFreeValue`, `createOption`, `validateFreeValue` et `separators`.

---

## 5. Clavier et lecteurs d'écran

| Touche | Effet |
| :--- | :--- |
| `↓` / `↑` | Parcourt les options (les désactivées sont sautées, bouclage) ; rouvre le menu après `Échap` si du texte est saisi. |
| `Entrée` | Choisit (ou coche) l'option active ; en mode strict ou multiple, la première correspondance est active dès la frappe. |
| `Échap` | Ferme le menu ; menu fermé : efface la recherche libre ou annule la saisie strict. |
| `Retour arrière` | Champ vide : retire la dernière pastille. |
| `←` (curseur au début) | Passe sur les croix des pastilles ; `←` / `→` pour s'y déplacer, `Suppr` ou `Retour arrière` pour retirer, `Échap` pour revenir. |

Le focus reste dans le champ texte (`aria-activedescendant`). Une région `role="status"` annonce le nombre
de suggestions, la pastille retirée ou le doublon ignoré.

---

## 6. Rendu (clair et sombre)

- **Repos** : bordure `border.strong` (≥ 3:1 sur le fond, dans les deux modes), ombre `shadows.sm`.
  Survol : bordure `text.body`.
- **Focus** : un seul anneau, sur le conteneur (`:focus-within`) : bordure de 2 px dans la couleur de focus
  et halo à 20 %. Le champ interne n'a ni bordure ni contour (le `:focus-visible` global est neutralisé).
- **Erreur** : bordure et anneau `danger`. **Désactivé** : fond `surfaceHover`, opacité 0,7.
- **Menu** : collé sous le champ (4 px), option active en `primary.subtle` / `primary.dark`, case à cocher
  (multiple) ou coche (unique) pour la sélection, description sur deux lignes au plus.

---

## 7. TagInput (API historique)

`TagInput` (`TagOption { id, label, color }`, `suggestions`, `allowCreate`) garde son API et repose désormais
sur `MultiAutocomplete`. La couleur d'un tag s'affiche en pastille ronde (le libellé reste lisible quelle que
soit la couleur). Pour un nouveau champ, préférer `MultiAutocomplete`.
