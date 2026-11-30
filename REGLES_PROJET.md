# REGLES_PROJET.md

> Brouillon v1 à valider par Sidy Mohamed Senghor. L'IA lit ce fichier et REGLES_DESIGN.md avant chaque session de travail.

## 1. Stack technique
- Framework : Next.js (App Router) avec TypeScript.
- Style : Tailwind CSS, configuré d'après REGLES_DESIGN.md.
- Composants : shadcn/ui.
- Base de données, authentification et stockage de fichiers : Supabase (PostgreSQL, Supabase Auth, Supabase Storage). La base de données et le système de connexion intégrés à Replit ne sont pas utilisés.
- Versionnement : Git et GitHub.
- Hébergement : Vercel (déploiement automatique depuis GitHub).
- Outil de vibe coding : Replit.
- Deux langues (français et anglais) : bibliothèque next-intl (proposition). La langue est détectée d'après la langue du navigateur du visiteur, avec un sélecteur manuel.

## 2. Structure des dossiers
```
/
├── REGLES_DESIGN.md
├── REGLES_PROJET.md
├── README.md
├── docs/                  journal de prompts, rapport de sécurité, rapport Lighthouse
├── messages/              textes de l'interface (fr.json, en.json)
├── public/                fichiers statiques (logo, favicon)
├── src/
│   ├── app/
│   │   ├── [locale]/      pages publiques (accueil, projets/[id], 404)
│   │   └── admin/         espace admin (login, tableau de bord, modules)
│   ├── components/
│   │   ├── ui/            composants shadcn/ui
│   │   ├── public/        composants du site public
│   │   └── admin/         composants de l'espace admin
│   ├── lib/
│   │   ├── supabase/      clients Supabase (navigateur et serveur)
│   │   └── validation/    schémas de validation des formulaires
│   └── types/             types TypeScript
└── .env.local             secrets en local (jamais envoyé sur GitHub)
```

## 3. Conventions de code
- Noms de fichiers : kebab-case (exemple : carte-projet.tsx).
- Composants React : PascalCase. Variables et fonctions : camelCase.
- Tables et colonnes de la base : snake_case, sans accents (profil, competences, projets, experiences, liens_sociaux, messages, apparence, seo).
- Commentaires du code : en français.
- Messages de commit : en français, avec un préfixe (feat :, fix :, docs :, style :), un commit après chaque étape validée.
- Contenu bilingue : chaque texte affiché sur le site public existe en français et en anglais (colonnes avec suffixes _fr et _en, modifiables dans l'Admin).

## 4. Règles de sécurité
- Aucun secret (clé d'API, mot de passe, clé de service) dans le code, dans un prompt ou sur GitHub. Tout passe par les variables d'environnement (Secrets de Replit, réglages de Vercel).
- Le fichier .env.local est dans .gitignore.
- Seule la clé publique (anon) de Supabase peut être utilisée côté navigateur. La clé de service (service_role) n'est jamais exposée au navigateur et n'est jamais préfixée par NEXT_PUBLIC.
- La sécurité par ligne (RLS) est activée sur toutes les tables : lecture publique du contenu publié uniquement, écriture réservée à l'administrateur connecté.
- Un seul compte administrateur, créé dans Supabase Auth. Toutes les routes /admin sont protégées : redirection vers /admin/login si l'utilisateur n'est pas connecté, avec une vérification côté serveur pour chaque action.
- Les saisies sont validées côté formulaire et côté serveur. Aucun HTML brut injecté dans les pages.
- Images envoyées : JPG, PNG ou WebP uniquement, 5 Mo maximum à l'envoi, puis optimisées pour l'affichage. CV : PDF uniquement, 5 Mo maximum.
- Le formulaire de contact est protégé contre le spam (champ piège invisible et limitation du nombre d'envois).
- Les messages d'erreur affichés au visiteur n'exposent aucune information technique sensible.

## 5. Règles de gestion du contenu
- Tout contenu visible sur le site doit pouvoir être modifié depuis l'Admin, sans toucher au code.
- Le public lit uniquement ce qui est publié. Un projet masqué n'apparaît jamais sur le site public.
- Seul l'administrateur connecté peut créer, modifier ou supprimer du contenu.
- Toute suppression demande une confirmation.
- Les éléments des compétences et des projets sont réordonnables.
- Contenu fictif temporaire d'abord, pour voir le rendu. Le vrai contenu est saisi uniquement depuis l'Admin.
- Seul mon propre contenu est utilisé. Aucune donnée personnelle d'autres personnes (par exemple les références du CV) n'est publiée.

## 6. Façon de travailler avec l'IA
- Lire REGLES_DESIGN.md et REGLES_PROJET.md au début de chaque session.
- Un prompt, une tâche.
- À la fin de chaque tâche : expliquer ce qui a été changé et comment le tester.

## 7. Interdits
- Modifier un autre module que celui demandé.
- Supprimer des données ou des fichiers sans confirmation.
- Écrire un secret dans le code ou dans un message.
- Ajouter une bibliothèque, une couleur ou une police qui ne figure pas dans les règles sans m'en parler d'abord.
- Utiliser la base de données ou la connexion intégrées à Replit à la place de Supabase.
- Modifier les fichiers de règles sans que je le demande.
- Générer « tout le portfolio » en une seule fois.
