# Website Boilerplate — Agence Web

## Objectif
Boilerplate réutilisable pour créer rapidement des sites clients (sites vitrines).

## Architecture

### Frontend — Astro (SSG)
- Sites vitrines statiques déployés sur **Vercel**
- Un repo par client, basé sur ce boilerplate
- SSG : build statique, ultra rapide, SEO-friendly
- Rebuild automatique via **webhook Strapi → Vercel** à chaque publication

### Backend — Strapi (multi-tenant)
- **Une seule instance Strapi** sur le VPS, partagée entre tous les clients
- Base de données **PostgreSQL**
- Chaque client a un rôle/permission et ne voit que son propre contenu
- API REST ou GraphQL consommée par Astro au moment du build

### Workflow de publication
1. Le client se connecte à l'admin Strapi
2. Il rédige et publie un article de blog
3. Strapi déclenche un webhook vers Vercel
4. Vercel rebuild le site Astro du client concerné
5. Le site statique mis à jour est en ligne

## Contexte
- ~30 sites clients à gérer
- Clients non-techniques (avocats, tatoueurs…) → interface Strapi simple
- Contenu dynamique = blog uniquement (pour l'instant)
- Déploiement : Vercel (frontend) + VPS (Strapi + PostgreSQL)

## TODO — Skills à créer
- [ ] `new-client-site` : Scaffolding automatique d'un nouveau site client (clone boilerplate, configure variables : nom, couleurs, logo, URL Strapi, webhook Vercel)
- [ ] `strapi-setup-client` : Crée rôle/permissions Strapi + content types blog + webhook
- [ ] `deploy-check` : Checklist pré-déploiement (build, SEO, connexion API Strapi)
