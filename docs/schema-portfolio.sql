-- =====================================================================
-- schema-portfolio.sql : base de données du portfolio de Sidy Mohamed SENGHOR
-- À coller dans Supabase > SQL Editor, puis cliquer sur « Run ».
-- Brouillon v1 : à relire avant de l'exécuter.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 0. Fonction : « est-ce l'administrateur ? »
-- Un seul administrateur : le compte dont l'e-mail est celui ci-dessous.
-- (L'inscription publique doit aussi être désactivée dans Supabase Auth.)
-- ---------------------------------------------------------------------
create or replace function public.est_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((auth.jwt() ->> 'email') = 'sidymohaamed@gmail.com', false);
$$;

-- ---------------------------------------------------------------------
-- 1. Tables
-- Règle : _fr obligatoire, _en facultatif (le site affiche le français si
-- la version anglaise est vide).
-- ---------------------------------------------------------------------

-- Profil : une seule ligne (id = 1)
create table public.profil (
  id          smallint primary key default 1 check (id = 1),
  nom         text not null check (char_length(nom) <= 120),
  titre_fr    text not null check (char_length(titre_fr) <= 150),
  titre_en    text check (char_length(titre_en) <= 150),
  accroche_fr text not null default '' check (char_length(accroche_fr) <= 300),
  accroche_en text check (char_length(accroche_en) <= 300),
  photo_url   text,
  a_propos_fr text not null default '' check (char_length(a_propos_fr) <= 5000),
  a_propos_en text check (char_length(a_propos_en) <= 5000),
  email       text check (char_length(email) <= 200),
  whatsapp    text check (char_length(whatsapp) <= 30),
  cv_url_fr   text,
  cv_url_en   text
);

-- Compétences, regroupées par catégorie
create table public.competences (
  id           uuid primary key default gen_random_uuid(),
  nom_fr       text not null check (char_length(nom_fr) between 1 and 100),
  nom_en       text check (char_length(nom_en) <= 100),
  categorie_fr text not null check (char_length(categorie_fr) between 1 and 100),
  categorie_en text check (char_length(categorie_en) <= 100),
  niveau       smallint check (niveau between 1 and 5),
  icone        text check (char_length(icone) <= 50),
  ordre        integer not null default 0
);

-- Projets
create table public.projets (
  id                    uuid primary key default gen_random_uuid(),
  slug                  text not null unique
                        check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  titre_fr              text not null check (char_length(titre_fr) between 1 and 150),
  titre_en              text check (char_length(titre_en) <= 150),
  description_courte_fr text not null check (char_length(description_courte_fr) <= 300),
  description_courte_en text check (char_length(description_courte_en) <= 300),
  description_longue_fr text not null default '' check (char_length(description_longue_fr) <= 10000),
  description_longue_en text check (char_length(description_longue_en) <= 10000),
  technologies          text[] not null default '{}',
  lien_demo             text check (lien_demo is null or lien_demo ~ '^https?://'),
  lien_code             text check (lien_code is null or lien_code ~ '^https?://'),
  publie                boolean not null default false,
  ordre                 integer not null default 0,
  created_at            timestamptz not null default now()
);

-- Images des projets (un projet peut avoir plusieurs images)
create table public.projet_images (
  id        uuid primary key default gen_random_uuid(),
  projet_id uuid not null references public.projets(id) on delete cascade,
  url       text not null,
  alt_fr    text not null check (char_length(alt_fr) between 1 and 200),
  alt_en    text check (char_length(alt_en) <= 200),
  ordre     integer not null default 0
);
create index projet_images_projet_id_idx on public.projet_images (projet_id);

-- Expériences et formations
create table public.experiences (
  id             uuid primary key default gen_random_uuid(),
  type           text not null check (type in ('experience', 'formation')),
  intitule_fr    text not null check (char_length(intitule_fr) between 1 and 150),
  intitule_en    text check (char_length(intitule_en) <= 150),
  organisation   text not null check (char_length(organisation) between 1 and 150),
  date_debut     date not null,
  date_fin       date,  -- vide = en cours
  description_fr text not null default '' check (char_length(description_fr) <= 3000),
  description_en text check (char_length(description_en) <= 3000),
  check (date_fin is null or date_fin >= date_debut)
);

-- Liens vers les réseaux sociaux
create table public.liens_sociaux (
  id     uuid primary key default gen_random_uuid(),
  reseau text not null check (char_length(reseau) between 1 and 50),
  url    text not null check (url ~ '^https://'),
  ordre  integer not null default 0
);

-- Messages du formulaire de contact
create table public.messages (
  id         uuid primary key default gen_random_uuid(),
  nom        text not null check (char_length(nom) between 1 and 100),
  email      text not null check (char_length(email) between 5 and 200 and email like '%@%'),
  message    text not null check (char_length(message) between 1 and 2000),
  lu         boolean not null default false,
  created_at timestamptz not null default now()
);

-- Apparence : une seule ligne (id = 1)
create table public.apparence (
  id                 smallint primary key default 1 check (id = 1),
  couleur_principale text not null default '#09686A'
                     check (couleur_principale ~ '^#[0-9A-Fa-f]{6}$'),
  couleur_accent     text not null default '#FFA213'
                     check (couleur_accent ~ '^#[0-9A-Fa-f]{6}$'),
  police_titres      text not null default 'Montserrat'
                     check (police_titres in ('Montserrat')),
  police_texte       text not null default 'Montserrat'
                     check (police_texte in ('Montserrat')),
  mode_sombre_actif  boolean not null default false
);

-- Référencement (SEO) : une seule ligne (id = 1)
create table public.seo (
  id                smallint primary key default 1 check (id = 1),
  titre_fr          text not null check (char_length(titre_fr) <= 70),
  titre_en          text check (char_length(titre_en) <= 70),
  description_fr    text not null default '' check (char_length(description_fr) <= 200),
  description_en    text check (char_length(description_en) <= 200),
  image_partage_url text
);

-- ---------------------------------------------------------------------
-- 2. Lignes de départ des tables à ligne unique (contenu temporaire)
-- ---------------------------------------------------------------------
insert into public.profil (nom, titre_fr, email)
values ('Sidy Mohamed SENGHOR', 'Référent Digital', 'sidymohaamed@gmail.com');

insert into public.apparence default values;

insert into public.seo (titre_fr)
values ('Sidy Mohamed SENGHOR | Référent Digital');

-- ---------------------------------------------------------------------
-- 3. Sécurité par ligne (RLS) : activée sur TOUTES les tables
-- ---------------------------------------------------------------------
alter table public.profil        enable row level security;
alter table public.competences   enable row level security;
alter table public.projets       enable row level security;
alter table public.projet_images enable row level security;
alter table public.experiences   enable row level security;
alter table public.liens_sociaux enable row level security;
alter table public.messages      enable row level security;
alter table public.apparence     enable row level security;
alter table public.seo           enable row level security;

-- Lecture publique du contenu (visiteurs et administrateur)
create policy "lecture publique" on public.profil
  for select to anon, authenticated using (true);
create policy "lecture publique" on public.competences
  for select to anon, authenticated using (true);
create policy "lecture publique" on public.experiences
  for select to anon, authenticated using (true);
create policy "lecture publique" on public.liens_sociaux
  for select to anon, authenticated using (true);
create policy "lecture publique" on public.apparence
  for select to anon, authenticated using (true);
create policy "lecture publique" on public.seo
  for select to anon, authenticated using (true);

-- Projets : le public ne voit que les projets publiés ; l'admin voit tout
create policy "lecture projets publies" on public.projets
  for select to anon, authenticated
  using (publie = true or public.est_admin());

-- Images : visibles seulement si leur projet est publié ; l'admin voit tout
create policy "lecture images des projets publies" on public.projet_images
  for select to anon, authenticated
  using (
    public.est_admin()
    or exists (
      select 1 from public.projets p
      where p.id = projet_id and p.publie = true
    )
  );

-- Écriture : réservée à l'administrateur connecté (toutes les tables)
create policy "ecriture admin" on public.profil
  for all to authenticated using (public.est_admin()) with check (public.est_admin());
create policy "ecriture admin" on public.competences
  for all to authenticated using (public.est_admin()) with check (public.est_admin());
create policy "ecriture admin" on public.projets
  for all to authenticated using (public.est_admin()) with check (public.est_admin());
create policy "ecriture admin" on public.projet_images
  for all to authenticated using (public.est_admin()) with check (public.est_admin());
create policy "ecriture admin" on public.experiences
  for all to authenticated using (public.est_admin()) with check (public.est_admin());
create policy "ecriture admin" on public.liens_sociaux
  for all to authenticated using (public.est_admin()) with check (public.est_admin());
create policy "ecriture admin" on public.apparence
  for all to authenticated using (public.est_admin()) with check (public.est_admin());
create policy "ecriture admin" on public.seo
  for all to authenticated using (public.est_admin()) with check (public.est_admin());

-- Messages : lecture, modification et suppression réservées à l'admin.
-- Aucune politique d'insertion publique : l'envoi du formulaire passera par
-- une route serveur (protection anti-spam), avec la clé de service stockée
-- dans les variables d'environnement.
create policy "gestion admin" on public.messages
  for all to authenticated using (public.est_admin()) with check (public.est_admin());

-- ---------------------------------------------------------------------
-- 4. Stockage des fichiers (Supabase Storage)
-- Deux « buckets » publics en lecture : images et cv.
-- Types et poids limités : 5 Mo maximum.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('images', 'images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('cv',     'cv',     true, 5242880, array['application/pdf'])
on conflict (id) do nothing;

-- Seul l'administrateur peut ajouter, modifier ou supprimer des fichiers
create policy "ecriture admin fichiers" on storage.objects
  for all to authenticated
  using (bucket_id in ('images', 'cv') and public.est_admin())
  with check (bucket_id in ('images', 'cv') and public.est_admin());
