# ToolsBox Suite

Application Windows qui regroupe **38 outils du quotidien** dans une seule fenêtre, en **4 langues** : français, English, darija (lettres latines) et العربية (RTL). Chaque outil contient un encadré d'aide « Comment ça marche ? » avec les étapes et un exemple concret.

## Les outils

- **Images** : photos → PDF, compresser/redimensionner/convertir une image, watermark en lot, signature PNG, tailles réseaux sociaux, palette de couleurs, supprimer le fond, OCR image → texte, QR code
- **PDF** : fusionner, extraire des pages, réorganiser/pivoter/supprimer des pages, compresser
- **Texte** : compteur et casse, nettoyer les listes, CSV ↔ JSON, comparer deux textes, numéros de téléphone Maroc, traducteur, texte → audio
- **Dev** : convertisseur de codes, JSON, Base64/URL, hash SHA, UUID, couleurs, mot de passe, chiffrer un fichier
- **Travail** : étiquette 100×100 avec code-barres, lien WhatsApp, facture/devis PDF, pomodoro + flashcards, vidéo → GIF/MP3
- **Calculs** : unités, pourcentage/TVA/remise, âge, convertisseur de devises

## Confidentialité et internet

Les fichiers sont traités **localement** dans l'application et ne sont pas envoyés sur un serveur. Deux exceptions honnêtes :

- le **traducteur** envoie le texte saisi à une API de traduction ;
- certains outils ont besoin d'**internet** pour télécharger des bibliothèques, des modèles (OCR, suppression de fond) au premier usage, ou les taux de change en direct.

## Développement

```bash
npm install
npm start        # lancer l'application en développement
```

## Construire le package Microsoft Store

Le package Store (AppX/MSIX) se construit **sur Windows** — ou automatiquement sur GitHub Actions (runner `windows-latest`) via le workflow `.github/workflows/build-msix.yml`, déclenché manuellement (workflow_dispatch) ou à chaque push sur `main`.

```bash
npm install
npm run dist     # génère les icônes PNG, puis electron-builder --win appx --x64
```

Les icônes et tuiles PNG ne sont pas versionnées : elles sont générées depuis `build/icon.svg` par `npm run generate-icons` (script `scripts/generate-icons.js`, basé sur sharp), automatiquement avant le packaging, en local comme sur GitHub Actions.

Le package produit (`dist/ToolsBoxSuite-1.0.0.appx`) s'uploade dans Partner Center ; Microsoft le signe gratuitement pendant la certification, aucun certificat n'est nécessaire. L'identité du package (`identityName`, `publisher`, `publisherDisplayName` dans `package.json`) correspond au produit réservé dans Partner Center et ne doit pas être modifiée.

Pour une nouvelle version : augmenter `version` dans `package.json` (format `x.y.z`, le Store ajoute `.0`), reconstruire, puis soumettre la mise à jour dans Partner Center.

## Auteur

Ossama Hamrani
