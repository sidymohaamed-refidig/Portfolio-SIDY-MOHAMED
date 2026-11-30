# Schéma de la base de données

Document à placer dans `docs/` : il décrit la base du portfolio (étape 8).

## Tables

| Table | Contenu | Lignes |
|---|---|---|
| profil | nom, titre, accroche, photo, à propos, e-mail, WhatsApp, URL des CV | une seule (id = 1) |
| competences | nom, catégorie, niveau (1 à 5), icône, ordre | plusieurs |
| projets | titre, descriptions courte et longue, technologies, lien démo, lien code, publié ou masqué, ordre | plusieurs |
| projet_images | image, texte alternatif, ordre, rattachée à un projet | plusieurs |
| experiences | type (expérience ou formation), intitulé, organisation, dates, description | plusieurs |
| liens_sociaux | réseau, URL, ordre | plusieurs |
| messages | nom, e-mail, message, date, lu ou non lu | plusieurs |
| apparence | couleurs principales, polices autorisées, mode sombre actif | une seule (id = 1) |
| seo | titre, description, image de partage | une seule (id = 1) |

## Relation
Un projet possède plusieurs images : `projet_images.projet_id` référence `projets.id`. Si un projet est supprimé, ses images le sont aussi.

## Textes bilingues
Chaque texte affiché existe en français (`_fr`, obligatoire) et en anglais (`_en`, facultatif). Si la version anglaise est vide, le site affiche le français.

## Sécurité (RLS activée sur toutes les tables)
- Lecture publique : profil, compétences, expériences, liens sociaux, apparence, SEO.
- Projets : le public ne voit que les projets publiés. Leurs images suivent le même principe.
- Écriture : réservée à l'administrateur connecté (compte unique identifié par son e-mail, inscription publique désactivée).
- Messages : lecture, modification et suppression réservées à l'administrateur. L'envoi passe par une route serveur anti-spam.

## Stockage
- Bucket `images` : JPG, PNG, WebP, 5 Mo maximum.
- Bucket `cv` : PDF, 5 Mo maximum.
- Lecture publique, écriture réservée à l'administrateur.
