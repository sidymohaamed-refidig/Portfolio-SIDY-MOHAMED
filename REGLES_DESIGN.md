# REGLES_DESIGN.md

> Brouillon v1 à valider par Sidy Mohamed Senghor. Chaque règle ci-dessous doit être relue et acceptée avant d'être donnée à l'IA.
> Source principale : la charte graphique SEEDY. Les valeurs marquées (proposition) ne viennent pas de la charte et restent à valider.

## 1. Identité et ambiance
- Nom du portfolio : SIDY MOHAMED SENGHOR. Le logo SEEDY apparaît dans l'en-tête et le pied de page.
- Public visé : recruteurs et clients.
- 3 mots qui décrivent l'ambiance : minimaliste, moderne, élégant.
- Inspirations (3 sites que j'aime et pourquoi) :
  - Peter McKinnon : un univers visuel fort pour la photo et la vidéo, et un contact direct avec les clients.
  - Steven Hanley : un design minimaliste avec une typographie marquée.
  - Will Burrard-Lucas : il montre clairement son style de photographe et rend le contact commercial évident.
- Ce que je ne veux surtout pas : un site trop chargé, des couleurs qui ne suivent pas la charte, plus d'une couleur d'accent, des effets ou des ombres sur le logo.

## 2. Couleurs (codes hexadécimaux)
- Couleur principale : vert #09686A (titres, navigation, fonds de sections, pied de page).
- Couleur secondaire : violet #480058, usage rare (petits détails uniquement).
- Couleur d'accent (boutons, liens) : orange #FFA213. Le texte posé dessus est toujours foncé (#1A1A1A), jamais blanc.
- Fond clair : #FFFFFF (surfaces secondaires : #F5F7F7, proposition).
- Fond sombre : #0B1F20 (proposition).
- Texte principal : #1A1A1A (proposition). Texte secondaire : #4A5559 (proposition). En mode sombre : texte principal #F2F5F5 (proposition).
- Couleurs d'état : succès #2E7D32 (proposition, réservée aux états), erreur #B72818, avertissement #FFA213 avec texte foncé.
- Nuances : seules les nuances plus claires ou plus foncées des quatre couleurs de la charte sont autorisées. En mode sombre, le vert #09686A seul est trop sombre pour du texte : on utilise ses nuances claires.
- Règle de contraste : le texte doit rester lisible sur chaque fond (voir section 8).

## 3. Typographie
- Police des titres : Montserrat Bold (700), chargée avec next/font.
- Police du texte : Montserrat Regular (400). Medium (500) pour les mises en avant.
- Tailles (mobile / ordinateur) : titre 1 : 36 / 48 px ; titre 2 : 28 / 32 px ; titre 3 : 20 / 24 px ; texte : 16 px ; petit texte : 14 px.
- Graisses autorisées : 400, 500 et 700 uniquement.
- Hauteur de ligne : 1,6 pour le texte, 1,2 pour les titres. Longueur maximale d'une ligne : environ 70 caractères.

## 4. Espacements et grille
- Unité d'espacement de base : 8 px (tous les espacements sont des multiples de 8).
- Largeur maximale du contenu : 1200 px, centré.
- Marges latérales : 16 px sur mobile, 32 px sur tablette, 48 px sur ordinateur. Espace entre sections : 64 px sur mobile, 96 px sur ordinateur.
- Grille : 1 colonne sur mobile, 2 sur tablette, 3 sur ordinateur (pour les cartes de projet).
- Points de rupture : 640 px, 768 px, 1024 px, 1280 px (ceux de Tailwind). Conception mobile d'abord.

## 5. Composants
- Boutons :
  - Principal : fond orange #FFA213, texte #1A1A1A, coins arrondis de 8 px, hauteur minimale de 44 px. Survol : nuance plus foncée de l'orange. Focus : anneau vert visible. Désactivé : opacité réduite de moitié.
  - Secondaire : contour vert #09686A, texte vert, fond transparent.
  - Texte (lien) : vert, souligné au survol.
- Cartes de projet : image en haut au format 16/9, titre, description courte (2 lignes), badges des technologies, liens démo et code. Coins arrondis de 12 px, ombre légère.
- Formulaires : étiquette visible au-dessus de chaque champ, hauteur de champ de 44 px, erreur en rouge #B72818 avec un texte et une icône (jamais la couleur seule). Messages d'erreur clairs, sans détail technique.
- Navigation : barre fixe en haut. Le logo SEEDY est à gauche (hauteur 32 px sur mobile, 40 px sur ordinateur) et mène à l'accueil. À droite : les liens, le sélecteur de langue et le bouton du mode sombre. Sur mobile : le logo à gauche et un menu hamburger à droite. Le logo respecte la zone de respiration de la charte. En mode sombre, on utilise la version monochrome claire du logo.
- Pied de page : fond vert #09686A, texte blanc, logo SEEDY monochrome blanc, liens vers les réseaux sociaux, e-mail et WhatsApp.

## 6. Images et icônes
- Style des images : photos et vidéos personnelles, soignées et cohérentes entre elles. Pas de photos génériques.
- Rapport largeur/hauteur des images de projet : 16/9. Photo de profil : carrée ou ronde.
- Bibliothèque d'icônes unique : Lucide. Icônes de réseaux sociaux : celles de Lucide, ou à défaut une seule autre série à valider.
- Textes alternatifs obligatoires pour chaque image, dans la langue du site.
- Le logo n'est jamais déformé, recoloré ou modifié.

## 7. Animations et interactions
- Animations autorisées : apparition douce (fondu avec léger glissement) et changement d'état au survol.
- Durée maximale : 300 ms.
- Respect obligatoire de la préférence « réduire les animations » (prefers-reduced-motion) : aucune animation dans ce cas.

## 8. Accessibilité et performance
- Contraste minimal : 4,5:1 pour le texte normal, 3:1 pour le grand texte et les éléments d'interface.
- Navigation au clavier sur tous les éléments, avec un focus visible.
- Poids maximal d'une image : 300 Ko, en WebP via le composant d'image de Next.js. Les vidéos ne sont pas lues automatiquement.
- Score Lighthouse minimal visé : 90 en accessibilité et en bonnes pratiques ; 85 en performance.

## 9. Ton éditorial
- Langues du site : français et anglais. La langue s'affiche automatiquement selon la langue de l'appareil du visiteur, avec un sélecteur pour changer.
- Ton des textes : professionnel et chaleureux.
- Personne utilisée : « je » (première personne du singulier), partout.

## 10. Interdits
- Ajouter une couleur qui ne vient pas de la charte (hors états : succès, erreur, avertissement) et utiliser plus d'une couleur d'accent.
- Utiliser une autre police que Montserrat, ou une graisse hors 400, 500 et 700.
- Mettre du texte blanc sur l'orange.
- Modifier le logo (couleurs, proportions, typographie), lui ajouter des ombres ou des effets, ou le placer sur un fond qui nuit à sa lisibilité.
- Créer un composant sans respecter les règles ci-dessus, ou sans texte alternatif.
- Ajouter des animations de plus de 300 ms ou ignorer « réduire les animations ».
- Charger plus d'une bibliothèque d'icônes.
