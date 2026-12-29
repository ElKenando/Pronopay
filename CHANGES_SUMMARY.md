# Renommage du projet en PronoPay

## Résumé des modifications

### 1. Renommer le dossier du projet (Projet appli_Deepseek harnes → Appli_PronoPay)
**État :** Non effectué depuis la session DSH (dérouillé par le processus hôte).

Le dossier `Projet appli_Deepseek harnes` est verrouillé par le processus DeepSeek Harness qui héberge cette session. Le renommage doit être effectué hors-session (via la ligne de commande Windows ou en copiant le dossier).

### 2. Renommer l'application (title → PronoPay)

Fichiers modifiés dans `mobile_app/lib/app/app.dart` :
- `title: 'PronoPay'` — titre de l'application Material

Fichiers de plateforme mis à jour :
- `mobile_app/macos/Runner/Configs/AppInfo.xcconfig` → `PRODUCT_NAME = PronoPay`
- `mobile_app/windows/CMakeLists.txt` → `set(BINARY_NAME "PronoPay")`
- `mobile_app/linux/CMakeLists.txt` → `set(BINARY_NAME "PronoPay")`
- `mobile_app/android/app/src/main/AndroidManifest.xml` → `android:label="PronoPay"`
- `mobile_app/web/manifest.json` → `"name": "PronoPay", "short_name": "PronoPay"`

### 3. Mettre à jour les Mentions légales (4 pages)

Tous les références `1xRecharge` ont été remplacées par `PronoPay` dans :

- `docs/legal/index.html` — titre, nom d'édition, textes descriptifs, URL GitHub Pages
- `docs/legal/terms.html` — titre, nom d'édition, descriptif du service, URL GitHub Pages
- `docs/legal/privacy.html` — titre, nom d'édition, politiques de confidentialité, URL GitHub Pages
- `docs/legal/delete-data.html` — titre, nom d'édition, procédures, URL GitHub Pages

### 4. Remplacer les URLs GitHub Pages
Ancien : `https://elkenando.github.io/Projet-appli_1xrecharge_Deepseek-harnes/legal`
Nouveau : `https://elkenando.github.io/Appli_PronoPay/legal`

Dans les 4 fichiers légaux.

## Note sur le dossier
Le dossier `Projet appli_Deepseek harnes` est verrouillé par le processus hôte DSH. Pour renommer le dossier :
1. Arrêter la session DSH ou copier le dossier hors de l'arborescence verrouillée
2. Utiliser `Rename-Item` ou `mv` sur le système de fichiers
3. Mettre à jour les chemins relatifs dans les configurations (déjà fait pour les fichiers source)

Toutes les modifications de contenu (titres, noms, mentions légales) ont été appliquées avec succès.