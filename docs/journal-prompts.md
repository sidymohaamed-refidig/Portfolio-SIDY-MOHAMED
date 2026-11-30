# Journal de prompts : portfolio Sidy Mohamed SENGHOR

> À placer dans `docs/journal-prompts.md`. Pour chaque étape importante : prompt initial, résultat obtenu, problème rencontré, prompt amélioré, résultat final, vérification. Les parties « À compléter » sont à remplir par toi, avec ce que tu as réellement constaté.
> Livrable final : tes 10 meilleurs prompts et 5 échecs analysés.

---

## Étape 4 : initialiser le projet
- **Outil** : agent Replit.
- **Prompt initial** : voir la structure CREATE utilisée (rôle, contexte, demande, contraintes, critères d'acceptation, interdits). Il demandait un projet Next.js avec TypeScript, Tailwind CSS et shadcn/ui, sans aucune page.
- **Résultat obtenu** : le projet démarre. La racine affiche l'erreur 404 de Next.js, ce qui est normal puisqu'aucune page n'existe.
- **Problème rencontré** : l'agent a dû corriger de lui-même la détection des classes de Tailwind (limitée au dossier `src/`) et autoriser le domaine de développement de Replit dans `next.config.ts`. Ces corrections n'étaient pas dans mon prompt.
- **Prompt amélioré** : demande de diagnostic, sans modification, listant les dépendances, l'emplacement des couleurs et de la police, le contenu de `.gitignore`, et les fichiers modifiés pour ces corrections.
- **Résultat final** : `.env.local` ignoré par Git, couleurs et Montserrat configurés, aucune page ni aucun composant créé. L'agent a enregistré ses commits (en anglais) sur la branche principale.
- **Vérification** : lecture de la réponse de l'agent, panneau Git de Replit, contrôle du dépôt GitHub. À compléter : date et résultat de ton propre contrôle.
- **À retenir** : un agent peut modifier des fichiers de configuration non demandés. Toujours demander la liste des fichiers modifiés.

---

## Étape 5 : composants de base (en cours)
- **Prompt initial** : méthode CREATE. Demande d'un en-tête avec le logo SEEDY, d'un pied de page, d'un conteneur, de boutons et d'une carte de projet, avec une page temporaire `/composants`.
- **Résultat obtenu** : l'agent a créé la page temporaire avec les éléments demandés.
- **Problème rencontré** : (1) la version de Lucide installée n'a pas les logos Instagram et LinkedIn, remplacés par des pictogrammes génériques, ce qui est conforme à REGLES_DESIGN.md ; (2) la limite quotidienne gratuite de Replit a été atteinte avant le build final, la vérification des logos et le commit.
- **Prompt amélioré** : message court de reprise (build final, vérification de `/composants`, logos et liens, commit en français).
- **Résultat final** : À compléter.
- **Vérification** : À compléter (mobile et ordinateur : vert #09686A, boutons orange avec texte foncé, Montserrat partout, logo non déformé).
- **À retenir** : le plan gratuit limite les crédits par jour. Prévoir des prompts précis et une seule tâche à la fois.

---

## Étape 8 : base de données
- **Outil** : Claude (IA de réflexion) pour le schéma, puis Supabase pour l'application.
- **Prompt initial** : demande d'un schéma de base de données avec règles de sécurité, d'après les tables et règles de gestion du sujet.
- **Résultat obtenu** : un script SQL créant 9 tables (profil, competences, projets, projet_images, experiences, liens_sociaux, messages, apparence, seo), la sécurité par ligne (RLS) et deux espaces de stockage (images, cv).
- **Décisions que j'ai prises après relecture** : table à part pour les images de projets ; textes en français obligatoires et en anglais facultatifs ; un seul administrateur identifié par son e-mail ; messages de contact écrits seulement par une route serveur ; polices et couleurs contrôlées dans la table « apparence ». À compléter : toute correction supplémentaire que tu as demandée.
- **Résultat final** : script exécuté dans le SQL Editor de Supabase (« Success. No rows returned »).
- **Vérification** : requête de contrôle sur `pg_tables` (9 tables avec RLS activée), tables à ligne unique remplies, espaces de stockage présents, aucune alerte dans les conseils de sécurité. Inscription publique désactivée dans Supabase Auth.
- **À retenir** : relire et corriger un schéma avant de l'appliquer, et ne jamais exécuter deux fois un script de création.

---

## Étapes suivantes à documenter
Étape 6 (sections), étape 7 (détail projet et page 404), étape 9 (connexion à Supabase), étape 10 (authentification), étapes 11 et 12 (Admin), étapes 13 et 14 (tests), étapes 15 et 16 (déploiement).

## Modèle à copier pour chaque nouvelle étape
- **Prompt initial** :
- **Résultat obtenu** :
- **Problème rencontré** :
- **Prompt amélioré** :
- **Résultat final** :
- **Vérification** :
- **À retenir** :
