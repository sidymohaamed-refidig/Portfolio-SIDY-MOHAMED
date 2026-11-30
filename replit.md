# Configuration du projet

- Le serveur de développement se lance avec `npm run dev` sur le port 5000.
- L'application utilise Next.js App Router, TypeScript et Tailwind CSS.
- La configuration shadcn/ui est dans `components.json`. Aucun composant n'a encore été ajouté.
- Les couleurs et la typographie suivent `REGLES_DESIGN.md`.
- Les règles de projet se trouvent dans `REGLES_PROJET.md`.
- `.env.local` est ignoré par Git et ne doit jamais contenir de valeurs publiées.
- Pour la base de données, l'authentification et les fichiers, utiliser Supabase; ne pas utiliser les services intégrés de Replit.
- Aucune route de page n'est créée à cette étape. La racine peut donc afficher une 404 jusqu'à l'ajout explicite d'une page.
