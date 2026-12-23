# Portfolio professionnel – Aladé Williame

Portfolio bilingue (français / anglais), orienté **Full Stack Java Developer — Enterprise Business Applications**, réalisé en HTML, SCSS, TypeScript, JavaScript, Vite et Swiper.

## Lancer le site (IntelliJ IDEA ou terminal)

Ouvrir le dossier MyResume, puis exécuter avec Node.js 22 LTS (22.6 ou version ultérieure pour les tests) :

```sh
npm ci
npm run dev
```

Ouvrir l'URL affichée dans le terminal (généralement http://localhost:5173).

## Traductions EN / FR

- `res/ts/translations.ts` : dictionnaire typé. Les types `Language` et `TranslationKey` vérifient les langues et la correspondance FR/EN.
- `res/ts/i18n.ts` : sélection de langue, détection du navigateur, persistance dans localStorage, traduction du contenu et de ses attributs.
- `index.html` : ajouter un attribut `data-i18n="ma_cle"` sur un élément qui contient uniquement le texte à traduire. Pour conserver les icônes, placer la traduction dans un `span` à l'intérieur du bouton ou du lien.
- Attributs également pris en charge : `data-i18n-placeholder`, `data-i18n-title`, `data-i18n-aria-label`, `data-i18n-alt`, `data-i18n-value`, `data-i18n-content`.
- `res/ts/validationForm.ts` : messages du formulaire de contact traduits.
- `res/ts/swiper.ts` : libellés accessibles du carrousel traduits.
- `res/scss/modules/_i18n.scss` : styles du sélecteur et des contenus mis à jour.

Le changement de langue est sans rechargement ni API de traduction externe. Les nouveaux textes doivent être ajoutés au dictionnaire dans les deux langues.

Le portfolio distingue les projets professionnels et le projet E-commerce planifié. AWS, Docker et CI/CD sont des objectifs de perfectionnement, pas des certifications obtenues. La page CV (`myResumeCv/`) et le PDF historique sont conservés tels quels, conformément à la demande.

## Production

```sh
npm run build
npm run serve
```

Déployer l'ensemble du dossier `dist/`. Le workflow GitHub Pages compile désormais le projet avant le déploiement. Le chemin relatif Vite permet l'hébergement dans un sous-répertoire.

Le formulaire conserve la configuration publique EmailJS d'origine. Vérifier le domaine autorisé, les quotas et les protections anti-abus avant publication.

## Mise à jour depuis l’ancienne archive

Les fichiers `res/js/translations.js` et `res/js/i18n.js` ont été remplacés par leurs équivalents TypeScript dans `res/ts/`. Si tu copies les nouveaux fichiers dans un ancien dossier, supprime les deux anciens modules après avoir vérifié que les imports ont été mis à jour. Les autres fichiers JavaScript du site et la page CV ne changent pas.

## Vérification

```sh
npm test
# Vérification de types stricte des modules i18n et du formulaire
# (nécessite un compilateur TypeScript disponible sur ta machine).
npx --package typescript tsc --project tsconfig.i18n.json
```


Vérifications locales de cette migration : cohérence des clés FR/EN et attributs HTML, syntaxe TypeScript et tests d’internationalisation avec un DOM simulé. Le compilateur TypeScript, les dépendances nécessaires au build Vite et le navigateur n’étaient pas disponibles dans cet environnement ; exécuter la vérification de types, le build et la vérification visuelle après installation. Aucun message réel n’a été envoyé.
