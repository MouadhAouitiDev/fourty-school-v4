# Landing page – Fourti School Formation

Page de présentation du centre (React + Vite + Motion), en quatre langues : français, anglais, arabe (de droite à gauche) et chinois.

## Personnaliser

- **`src/config.js`** : coordonnées (téléphones, e-mail, adresse), lien de la plateforme en ligne (`platformUrl`), liste des formations, du pôle numérique et des atouts avec leurs icônes.
- **`src/i18n.js`** : tous les textes du site, dans chaque langue (`fr`, `en`, `ar`, `zh`). Pour changer un texte, modifiez-le dans les quatre langues.
- **`src/assets/`** : logo, emblème et photo de la salle informatique. Remplacez-les par des fichiers de même nom pour changer les images.
- **`index.html`** : titre et description par défaut pour Google.

La langue affichée suit celle du navigateur du visiteur (français par défaut). Le choix fait dans le sélecteur est mémorisé.

Ajouter une langue : ajoutez-la dans `languages` (`src/config.js`) et copiez un bloc complet dans `src/i18n.js`.

Formulaire de contact : par défaut, il ouvre l'application e-mail du visiteur. Pour recevoir les messages directement, créez un formulaire gratuit sur un service comme Formspree et collez son URL dans `formEndpoint`.

## Lancer en local

```bash
npm install
npm run dev
```

## Déployer sur Vercel

1. Mettez le projet sur GitHub.
2. Sur vercel.com : **Add New → Project**, importez le dépôt.
3. Vercel détecte Vite tout seul (build : `npm run build`, dossier : `dist`). Cliquez sur **Deploy**.
4. Dans **Settings → Domains**, ajoutez le nom de domaine du centre.

Sans GitHub : `npx vercel` dans ce dossier.
