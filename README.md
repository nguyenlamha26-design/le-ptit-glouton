# Le P’tit Glouton — site immersif 3D

Un globe 3D « magique » : on part de Rimouski, des arcs dorés relient chaque pays qui s’illumine, et chaque sucette ouvre l’histoire du pays et de ses marques.

## Lancer en local

Le site est statique (HTML, CSS, JS) mais doit être servi par un serveur web (pas en double-cliquant sur le fichier) :

```
npx serve le-ptit-glouton
```

Ou, dans l’app Claude, la configuration `le-ptit-glouton` de `.claude/launch.json` (port 8768).

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page, introduction, chapitres (Notre histoire, Paniers, Nous trouver, Passeport) |
| `styles.css` | Identité visuelle (couleurs du document PFE : ocre doré, orange brûlé, brun chocolat, crème) |
| `app.js` | Globe 3D (Three.js), sucettes, arcs, comète de la Zone Insolite, panneau d’histoire, passeport |
| `data.js` | **Tout le contenu modifiable** : pays, histoires, produits, saveurs, paniers |
| `images/` | Logo et photos de produits tirés du document PFE |

## Modifier le contenu

Tout se fait dans `data.js` :
- **Ajouter un pays** : copier un bloc de `ESCALES`, changer `id`, `lat`/`lon` (ville), `iso` (code pays numérique ISO 3166, ex. `'840'` pour les États-Unis) et le texte.
- **Annoncer un pays à venir** : ajouter `aVenir: true` (sucette translucide, « bientôt »).
- **Ajouter un produit** : ajouter une ligne dans `produits`, avec la photo dans `images/produits/`.

## Glou et les films

- **Glou** (`mascotte.js`) : la mascotte, un biscuit voyageur en casque d’aviateur. Il suit la souris des yeux, parle en bulles, réagit aux tampons (il croque !), propose des destinations si le visiteur hésite et ouvre un menu quand on clique sur lui. Ses répliques par pays sont dans `GLOU` (fin de `data.js`).
- **Films** (`film.js`) : chaque escale a un film en 8 épisodes : ✈️ le voyage depuis Rimouski sur la carte (compteur de km), 📖 l’histoire (ciel qui passe au coucher du soleil), 🏮 une tradition, 🍬 les saveurs (un produit à la fois sous le projecteur, puis le conseil de Glou), 🗣️ le mot du pays (avec prononciation), 💡 le saviez-vous, ❓ un quiz interactif et 🎟️ le tampon. Bandes cinéma, grain, transitions en iris, barre d’épisodes cliquable, flèches ← → du clavier. Le décor de chaque pays est dans `SCENES`, les traditions, mots, quiz et conseils dans `EPISODES` (fin de `data.js`).
- **Musique et voix** (`audio.js`) : musique d’ambiance générée par le navigateur (une gamme par région) et bruitages, activés par défaut ; narration à voix haute facultative (voix du navigateur).
- **Le cinéma de Glou** : bouton « 🎬 Les films » — une affiche par pays, et « Tout regarder » enchaîne tous les films (tour du monde).
- **Vos propres vidéos** : ajoutez `video: 'videos/coree.mp4'` à une escale (fichier dans `le-ptit-glouton/videos/`) : la vidéo remplace le paysage dessiné, dans la carte postale et dans le film.

## La boutique en ligne

`boutique.js` et `boutique.css` (bouton « 🛍️ Boutique », lien direct `…/#boutique`) :
- **Catalogue** : tous les produits, regroupés par pays, avec filtres par sélection et par pays, recherche, tri par prix, choix de la saveur.
- **Panier** (🛒) : quantités, sous-total, emballage, total ; gardé dans le navigateur. « Réserver ma commande » produit un bon de commande à imprimer ou copier : **le paiement et la cueillette se font en boutique** (pas de paiement en ligne).
- **Atelier d’emballage en 3D** (`…/#boutique-atelier`) : panier en osier, bouquet, boîte cadeau, valise, bocal ou sac kraft, à faire tourner, garnis des vrais paquets choisis. Styles tout prêts, ruban et nœud, papier et motif, décorations (fleurs, eucalyptus, guirlande, sucettes, papillotes, confettis), décor, drapeaux des pays, petit mot sur l’étiquette et image téléchargeable. Les décorations sont comprises dans le prix de l’emballage.
  - `emballage3d.js` : la scène (contenants, rubans, décorations, décors). `paquets.js` : la découpe de chaque paquet dans les photos du catalogue ; pour un nouveau produit, y ajouter une ligne (forme, taille, coins du paquet dans l’image), sinon une boîte de la maison avec son émoji est affichée.
  - Sans WebGL, un dessin simplifié prend le relais. Une saveur sans photo est illustrée par un autre paquet de la même gamme.
- **Prix** : les prix sont **indicatifs** et se modifient dans `PRIX` en haut de `boutique.js` ; les emballages (prix, nombre de places) dans `EMBALLAGES`.

## Fonctionnalités

- Introduction animée « Du coin de la rue à l’autre bout du monde »
- 15 escales + 2 « prochaines escales » (Turquie, Liban) + la Zone Insolite en comète
- Passeport gourmand : chaque pays visité est tamponné (mémorisé dans le navigateur)
- Le passeport devient une idée de panier cadeau (Découverte, Classique, Premium)
- Voyage guidé automatique, liens directs vers un pays (ex. `…/#coree`)
- Mobile : panneau en bas de l’écran
- Animations réduites respectées ; ajouter `?animations=1` à l’adresse pour forcer l’expérience complète

## À valider par l’équipe

- Les histoires sont des textes de marque rédigés à partir du document PFE : relire les anecdotes historiques avant la mise en ligne.
- Le catalogue du PFE a encore des fiches vides (produits 32 à 40 du Voyage Américain, KitKat japonais, Coin Québécois) : elles sont à compléter dans `data.js`.
- L’adresse affichée (80A, rue Saint-Germain Est) est celle du local repéré dans le PFE.
- Le site charge Three.js, la carte du monde et les polices depuis Internet (jsDelivr, Google Fonts) : il faut une connexion.
