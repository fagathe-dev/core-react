# Documentation des Composants Formulaires

Ce document détaille l'utilisation des composants atomiques de formulaire (`Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `Label`, `HelperText`), des champs composés (`TextField`, `TextareaField`, `ChoiceField`, `CheckField`, `ToggleField`) et des contrôles enrichis (`InputGroup`, `TagInput`, `FileDropzone`).

Tous les composants s'importent directement depuis l'index central :

```tsx
import {
  // Champs de haut niveau
  CheckField,
  ChoiceField,
  TextareaField,
  TextField,
  ToggleField,
  // Contrôles enrichis (CMS)
  FileDropzone,
  Slider,
  SliderField,
  InputAddon,
  InputGroup,
  TagInput,
  // Éléments atomiques
  Checkbox,
  HelperText,
  Input,
  Label,
  Radio,
  Select,
  Textarea,
  Toggle,
} from 'core-react/ui';
```

---

## 1. Types et Contrats de Base (`form.types.ts`)

* **`ValidationState`** : `'default' | 'valid' | 'invalid'` — Définit l'état visuel du composant.
* **`FieldBaseProps`** : Contrat socle des champs composés (`label`, `error`, `hint`, `required`, `id`).

---

## 2. Les Composants « Field » (Haut Niveau)

Ces composants intègrent automatiquement `Label`, le champ de saisie et `HelperText`, et supportent `React.forwardRef` pour `react-hook-form` :

* **`TextField`** : Encapsule `Input` avec `label`, `error`, `hint`, `required`.
* **`TextareaField`** : Encapsule `Textarea` (`rows = 3` par défaut).
* **`ChoiceField`** : Encapsule `Select` (les `<option>` sont passées en `children`).
* **`CheckField`** : Case à cocher (`type="checkbox"`) ou bouton radio (`type="radio"`) avec libellé aligné.
* **`ToggleField`** : Interrupteur `Toggle` avec libellé cliquable et message d'erreur.

---

## 3. Contrôles Enrichis pour le CMS

### 3.1. InputGroup & InputAddon

Permet d'accoler un préfixe (`leftAddon`) ou un suffixe (`rightAddon`) directement à un composant `<Input />` (ex. domaine d'URL avant un slug, icône de recherche).

| Prop | Type | Défaut | Description |
| :--- | :--- | :--- | :--- |
| `leftAddon` | `React.ReactNode` | `undefined` | Élément affiché à gauche du champ dans un `InputAddon` |
| `rightAddon` | `React.ReactNode` | `undefined` | Élément affiché à droite du champ dans un `InputAddon` |

```tsx
import { Icon, Input, InputGroup, Label } from 'core-react/ui';

export const SlugField = () => (
  <div>
    <Label htmlFor="post-slug">URL de l'article</Label>
    <InputGroup leftAddon="[https://blog.fr/posts/](https://blog.fr/posts/)" name="link" rightAddon="{<Icon" size="{16}"/>}>
      <Input id="post-slug" placeholder="mon-article-symfony"/>
    </InputGroup>
  </div>
);
```

### 3.2. TagInput (Sélecteur de tags avec pastilles colorées)

> Champs d'autocomplétion (`Autocomplete` : saisie libre ou choix obligatoire, `MultiAutocomplete` : pastilles) : voir [autocomplete.md](autocomplete.md). `TagInput` repose désormais sur `MultiAutocomplete` (même rendu, même clavier) et garde l'API ci-dessous.

Champ multi-sélection permettant d'associer des tags configurables avec pastille de couleur. Supporte l'autocomplétion via `suggestions`, l'ajout à la volée avec la touche `Enter` (`allowCreate`) et la suppression du dernier tag avec `Backspace`.

#### Type `TagOption`
```ts
export interface TagOption {
  id: string;
  label: string;
  color?: string; // Code hexadécimal ex: '#3b82f6'
}
```

#### Props (`TagInputProps`)

| Prop | Type | Défaut | Description |
| :--- | :--- | :--- | :--- |
| `label` | `string` | `undefined` | Libellé du champ |
| `value` | `TagOption[]` | — | Liste des tags actuellement sélectionnés |
| `onChange` | `(tags: TagOption[]) => void` | — | Callback déclenché à l'ajout ou au retrait d'un tag |
| `suggestions` | `TagOption[]` | `[]` | Catalogue de tags existants filtré lors de la saisie |
| `placeholder` | `string` | `'Ajouter un tag…'` | Texte indicatif lorsque aucun tag n'est sélectionné |
| `allowCreate` | `boolean` | `true` | Autorise la création d'un nouveau tag avec `Enter` |
| `error` | `string` | `undefined` | Message d'erreur de validation |
| `hint` | `string` | `undefined` | Texte d'aide sous le champ |

```tsx
import { useState } from 'react';
import { TagInput, TagOption } from 'core-react/ui';

const AVAILABLE_TAGS: TagOption[] = [
  { id: 'sf', label: 'Symfony', color: '#000000' },
  { id: 'react', label: 'React', color: '#0ea5e9' },
  { id: 'archi', label: 'Architecture', color: '#16a34a' },
];

export const PostTagsSelector = () => {
  const [selectedTags, setSelectedTags] = useState<TagOption[]>([AVAILABLE_TAGS[0]!]);

  return (
    <TagInput hint="Appuyez sur Entrée pour valider un tag." label="Tags de l'article" onChange="{setSelectedTags}" suggestions="{AVAILABLE_TAGS}" value="{selectedTags}"/>
  );
};
```

### 3.2 bis. SelectableCard (carte sélectionnable)

Bouton radio (`type="radio"`, défaut : un seul choix par `name`) ou case à cocher (`type="checkbox"`) natifs, masqués visuellement : la carte entière est le libellé (clavier, groupe radio, `FormData` natifs). Sélectionnée : fond `primary.subtle`, bordure `primary`, coche animée. Équivalent Design System : `.form-selectable-card` (page `forms/custom-choices`). Stories : **Forms › Selectable cards**.

| Prop | Type | Rôle |
| :--- | :--- | :--- |
| `type` | `'radio' \| 'checkbox'` | Choix unique (défaut) ou multiple. |
| `title` / `description` | `ReactNode` | Titre en gras et précision en texte secondaire. |
| `icon` | `string` | Icône MDI à gauche. |
| `name`, `value`, `checked`, `defaultChecked`, `disabled`, `onChange`… | attributs `<input>` | Transmis à l'input natif (`ref` comprise). |

```tsx
<fieldset>
  <legend>Formule</legend>
  <SelectableCard name="plan" value="basic" title="Plan Basic" description="Idéal pour démarrer" defaultChecked />
  <SelectableCard name="plan" value="pro" title="Plan Pro" description="Pour les équipes" />
</fieldset>
<SelectableCard type="checkbox" name="stack[]" value="ts" title="TypeScript" icon="code-tags" />
```

### 3.3. FileDropzone (Téléversement Drag & Drop)

Zone de glisser-déposer et de sélection de fichiers pour la médiathèque et les blocs d'images/vidéos, avec vérification automatique du poids maximal (`maxSizeMb`).

#### Props (`FileDropzoneProps`)

| Prop | Type | Défaut | Description |
| :--- | :--- | :--- | :--- |
| `label` | `string` | `undefined` | Libellé affiché au-dessus de la zone |
| `accept` | `string` | `'image/*,video/*'` | Types MIME acceptés par l'input fichier |
| `multiple` | `boolean` | `false` | Autorise la sélection de plusieurs fichiers simultanément |
| `maxSizeMb` | `number` | `10` | Taille maximale par fichier en mégaoctets |
| `disabled` | `boolean` | `false` | Désactive le glisser-déposer et l'ouverture de l'explorateur |
| `error` | `string` | `undefined` | Message d'erreur externe |
| `hint` | `string` | `undefined` | Message d'aide sous la zone |
| `onFilesSelected` | `(files: File[]) => void` | — | Callback recevant le tableau des fichiers valides |

```tsx
import { FileDropzone } from 'core-react/ui';

export const CoverUploader = () => (
  <FileDropzone accept="image/png,image/jpeg,image/webp" hint="Formats recommandés : WebP ou PNG (ratio 16:9)." label="Image de couverture" maxSizeMb="{5}" onFilesSelected="{(files)"> console.log('Fichier prêt à être envoyé :', files[0])}
  />
);
```

### 3.4. Slider & SliderField (curseur)

Curseur basé sur un `<input type="range">` natif : clavier (flèches, Début, Fin, Page préc./suiv.), lecteurs d'écran et tactile sans code supplémentaire. Valeur mise en évidence au-dessus de la piste, libellés d'extrémités dessous. Équivalent Design System : `.form-range` (page `forms/range`).

```tsx
const [note, setNote] = useState<number | null>(null);

<SliderField
  label="Recommanderiez-vous ce service à votre entourage ?"
  hint="0 = Pas du tout · 10 = Tout à fait"
  value={note}
  onChange={setNote}
  min={0}
  max={10}
  minLabel="Pas du tout"
  maxLabel="Absolument"
  showValue
  formatValue={(v) => `${v}/10`}
/>
```

#### Props (`SliderProps`)

| Prop | Type | Défaut | Rôle |
| :--- | :--- | :--- | :--- |
| `value` | `number \| null` | — | Contrôlé. `null` = pas encore de réponse : curseur au milieu, grisé, `emptyText` affiché et lu. Le premier geste (glisser, clic sur le curseur, flèche, Espace) fixe la valeur. |
| `onChange` | `(value: number) => void` | — | Nouvelle valeur (nombre). |
| `min` / `max` / `step` | `number` | `0` / `100` / `1` | Bornes et pas. |
| `minLabel` / `maxLabel` | `string` | — | Libellés des extrémités, reliés au curseur par `aria-describedby`. |
| `showValue` | `boolean` | `false` | Affiche la valeur en grand au-dessus de la piste. |
| `formatValue` | `(v) => string` | `String` | Affichage et `aria-valuetext` (ex. « 8/10 », « 75 % »). |
| `emptyText` | `string` | `'Déplacez le curseur'` | Texte sans réponse. |
| `$validationState` | `ValidationState` | — | `invalid` : piste et remplissage en rouge, `aria-invalid`. |

`SliderField` ajoute `label`, `hint`, `error`, `required` (contrat `FieldBaseProps`, comme `TextField`). Utilitaires exportés : `sliderMidpoint(min, max, step)`, `sliderPercent(value, min, max)`.

Style : piste de 8 px dans une zone tactile de 44 px, partie remplie en `primary`, curseur blanc bordé (`primary`, ou `border.strong` sans réponse), anneau de focus du thème sur le curseur, animation désactivée sous `prefers-reduced-motion`.

---

## 4. Les Composants Atomiques (Bas Niveau)

À utiliser pour les barres de filtres ou les cellules de tableaux : `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `Label`, `HelperText`.

## MarkdownEditor

Éditeur Markdown contrôlé (`value` / `onChange`) avec barre d’outils, raccourcis et aperçu sûr : [markdown.md](../markdown.md).

```tsx
<MarkdownEditor label="Biographie" value={bio} onChange={setBio} rows={4} actions={['bold', 'italic', 'separator', 'ul', 'link']} />
```
