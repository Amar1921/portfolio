# Portfolio — Amar Syll

> Portfolio personnel full-stack avec thème éditorial gold · React + Vite + MUI · Backend Symfony API

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![MUI](https://img.shields.io/badge/MUI-5-007FFF?logo=mui&logoColor=white)](https://mui.com)
[![Symfony](https://img.shields.io/badge/Symfony-7-000000?logo=symfony&logoColor=white)](https://symfony.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---


## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Données de démonstration](#données-de-démonstration)
- [Déploiement](#déploiement)
- [Structure du projet](#structure-du-projet)
- [API Backend](#api-backend)
- [Personnalisation](#personnalisation)
- [Licence](#licence)

---

## Aperçu

Portfolio de développeur full-stack avec un design éditorial haut de gamme inspiré de la presse magazine. Le thème utilise une palette **or / noir / crème** avec typographies serif (Cormorant Garamond) et sans-serif (DM Sans) pour un rendu professionnel et distinctif.

Le frontend React consomme une API REST Symfony qui expose les données du portfolio (projets, formations, compétences, expériences) en trois langues (FR, EN, IT).

### Démo live

🔗 **[amarsyll.pro](https://amarsyll.pro)**

---

## Fonctionnalités

**Design & UX**
- Thème éditorial gold avec mode dark/light
- Preloader animé "A.S" avec gradient gold
- Particules d'arrière-plan interactives
- Barre de progression de scroll
- Animations et transitions fluides
- Responsive design (mobile-first)

**Contenu**
- Section Hero avec nom en gradient et liens sociaux
- Présentation multilingue (FR/EN/IT) avec statistiques
- Grille d'expériences professionnelles
- Grille de projets avec filtres (Tous / Récents / Archives)
- Page détail projet avec carousel d'images custom
- Compétences en pills triées par niveau
- Section formations avec table et certificats
- Section contact orientée CDI avec formulaire

**Technique**
- Internationalisation complète (react-i18next)
- Redux Toolkit pour la gestion d'état
- Carousel d'images custom (zéro dépendance)
- Sanitization HTML (DOMPurify)
- Rate limiting frontend
- SEO optimisé (meta tags, Open Graph, Schema.org)
- Google Analytics intégré

---

## Stack technique

| Couche | Technologies |
|--------|-------------|
| **Frontend** | React 18, Vite 5, MUI 5, Redux Toolkit |
| **Styling** | MUI Theme custom, Tailwind CSS (utilitaires) |
| **Routing** | React Router DOM v6 |
| **i18n** | react-i18next |
| **Backend** | Symfony 7, Doctrine ORM, EasyAdmin |
| **Base de données** | MySQL 8 |
| **Serveur** | Apache, PHP-FPM, Let's Encrypt |
| **Déploiement** | VPS auto-géré |

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│                   Frontend (React + Vite)        │
│                                                  │
│  App.jsx                                         │
│  ├── ThemeProvider (Gold Editorial Theme)         │
│  ├── ScrollProgressBar                           │
│  ├── ParticlesBackground                         │
│  └── Routes                                      │
│      ├── / ──────────── Portfolio.jsx             │
│      │   ├── HeroSection                         │
│      │   ├── AboutSection                        │
│      │   ├── ExperienceCards (2-col grid)         │
│      │   ├── Skills (pills)                      │
│      │   ├── Projects (2-col grid + filters)     │
│      │   ├── Contact (form + info)               │
│      │   └── Footer (4-col grid)                 │
│      ├── /project/:id ── ProjectDetail.jsx       │
│      │   ├── ImageCarousel (custom)              │
│      │   └── Prev/Next navigation                │
│      └── /formations ── Formation.jsx            │
│          └── TableauFormation (dialog + certs)   │
│                                                  │
│  Redux Store                                     │
│  └── dashboardSlice ── GET /portfolio            │
│                                                  │
└──────────────────────┬──────────────────────────┘
                       │ Axios
                       ▼
┌─────────────────────────────────────────────────┐
│            Backend (Symfony 7 REST API)           │
│                                                  │
│  GET /portfolio                                  │
│  → JSON: user info, projects[], formations[],    │
│    skylls[], experiences[], presentations        │
│                                                  │
│  POST /contact                                   │
│  → Envoi de message via formulaire               │
│                                                  │
│  Static: /uploads/projects/*.webp                │
│          /uploads/skylls/*.webp                   │
│          /uploads/certificats/*.jpg               │
│                                                  │
└─────────────────────────────────────────────────┘
```

---

## Installation

### Prérequis

- Node.js ≥ 18
- npm ou yarn
- Un backend Symfony exposant l'API `/portfolio` (voir [API Backend](#api-backend))

### Frontend

```bash
# Cloner le repo
git clone https://github.com/votre-username/portfolio.git
cd portfolio

# Installer les dépendances
npm install

# Copier la config d'environnement
cp .env.example .env

# Lancer en développement
npm run dev
```

Le serveur Vite démarre sur `http://localhost:5173`.

### Build de production

```bash
npm run build
npm run preview   # Pour tester le build localement
```

Les fichiers optimisés sont générés dans `dist/`.

---

## Configuration

### Variables d'environnement

Créer un fichier `.env` à la racine :

```env
# URL du backend Symfony (sans slash final)
VITE_BASE_URL=https://backend.portfolio.example.com

# Optionnel : URL de l'API de contact
VITE_CONTACT_URL=https://backend.portfolio.example.com/contact
```

### Polices Google Fonts

Le thème charge automatiquement **Cormorant Garamond** (titres) et **DM Sans** (body). Assurez-vous que les liens de preconnect sont dans votre `index.html` :

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

---

## Données de démonstration

Le fichier `fixtures.json` à la racine du projet contient des données d'exemple réalistes qui reproduisent exactement la structure de l'API. Il est utilisable pour :

- **Développement local** — Servir le JSON en mock pour travailler sans backend
- **Tests** — Vérifier le rendu de tous les composants
- **Documentation** — Comprendre la structure attendue par le frontend

### Utiliser les fixtures en mode mock

```javascript
// Dans votre dashboardSlice, remplacer temporairement l'appel API :
import fixtureData from '../../fixtures.json';

export const getDashboardData = createAsyncThunk(
    'dashboard/getData',
    async () => {
        // Mode mock (sans backend)
        return fixtureData;

        // Mode production (avec backend)
        // const response = await axios.get(`${BASE_URL}/portfolio`);
        // return response.data;
    }
);
```

### Structure des fixtures

```
fixtures.json
├── email, firstname, lastname, telephone
├── presentation_fr, presentation_en, presentation_it
├── adresse, github, linkedin
├── projects[]
│   ├── id, name, date, updated_at, is_displayed
│   ├── description_fr, description_en, description_it  (HTML)
│   ├── images[] → { id, path, name }
│   ├── link, github
├── formations[]
│   ├── id, title, school, location
│   ├── date_debut, date_fin
│   ├── description_fr, description_en, description_it
│   └── certificat → { path }
├── skylls[]
│   ├── id, name, rowss, colss
│   └── image → { path }
└── experiences[]
    ├── id, title, employer, location
    ├── date_debut, date_fin (null = en cours)
    └── description_fr, description_en, description_it
```

> **Note** : les champs `rowss` et `colss` dans `skylls` déterminent le niveau d'expertise (utilisé pour le tri et la taille des pills). Plus la valeur est basse, plus la compétence est mise en avant.

---

## Déploiement

### VPS (Apache + PHP-FPM)

```bash
# Build le frontend
npm run build

# Copier dist/ vers le serveur
rsync -avz dist/ user@server:/var/www/portfolio/

# Config Apache (VirtualHost)
<VirtualHost *:443>
    ServerName amarsyll.pro
    DocumentRoot /var/www/portfolio

    <Directory /var/www/portfolio>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted

        # SPA fallback
        FallbackResource /index.html
    </Directory>

    # SSL
    SSLEngine on
    SSLCertificateFile /etc/letsencrypt/live/amarsyll.pro/fullchain.pem
    SSLCertificateKeyFile /etc/letsencrypt/live/amarsyll.pro/privkey.pem
</VirtualHost>
```

### Vercel / Netlify

Le projet fonctionne directement avec ces plateformes. Ajouter un fichier de redirection pour le SPA :

**`vercel.json`**
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**`netlify.toml`**
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Structure du projet

```
src/
├── App.jsx                     # Routes + ThemeProvider + preloader
├── main.jsx                    # Point d'entrée React
├── i18n.js                     # Config internationalisation
│
├── utils/
│   └── portfolioTheme.js       # Thème MUI gold éditorial
│
├── redux/
│   ├── store.js
│   └── features/
│       ├── dashboardSlice.js   # Données portfolio (API)
│       └── uiSlice.js          # Dark mode, langue
│
├── pages/
│   └── portfolio/
│       ├── Portfolio.jsx       # Page principale (toutes sections)
│       ├── projects/
│       │   ├── Project.jsx     # Grille projets + filtres
│       │   ├── ProjectCard.jsx # Carte projet (sans images)
│       │   └── ProjectDetail.jsx # Détail + carousel custom
│       └── formations/
│           ├── Formation.jsx
│           └── TableauFormation.jsx
│
├── ui/
│   ├── footer.jsx              # Footer 4 colonnes
│   ├── contact.jsx             # Section contact + formulaire
│   ├── skills.jsx              # Compétences en pills
│   ├── scrollProgressBar.jsx
│   └── particlesBackground.jsx
│
├── error/
│   └── WithRateLimit.jsx       # HOC rate limiting
│
├── locales/
│   ├── fr/translation.json
│   ├── en/translation.json
│   └── it/translation.json
│
└── styles/
    └── app.css
```

---

## API Backend

Le frontend attend une API REST Symfony exposant un unique endpoint principal :

### `GET /portfolio`

Retourne toutes les données du portfolio en JSON. Voir `fixtures.json` pour la structure complète.

**Champs racine** : `email`, `firstname`, `lastname`, `telephone`, `presentation_fr/en/it`, `adresse`, `github`, `linkedin`

**Relations** : `projects[]`, `formations[]`, `skylls[]`, `experiences[]`

### Images

Les images sont servies en statique par le backend :

| Type | Chemin | Format |
|------|--------|--------|
| Screenshots projets | `/uploads/projects/*.webp` | WebP |
| Logos compétences | `/uploads/skylls/*.webp` | WebP |
| Certificats | `/uploads/certificats/*.jpg` | JPEG |

L'URL complète est construite côté frontend : `VITE_BASE_URL + image.path`

### `POST /contact`

Endpoint pour le formulaire de contact. Body attendu :

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Proposition CDI",
  "message": "Bonjour, je souhaite vous proposer..."
}
```

---

## Personnalisation

### Modifier le thème

Le thème est défini dans `src/utils/portfolioTheme.js`. Les couleurs principales :

```javascript
// Mode dark
primary: '#c9a55c'    // Or
background: '#0a0a0f'  // Noir profond
paper: '#12121a'       // Surfaces

// Mode light
primary: '#8b6914'     // Or foncé
background: '#f7f5f0'  // Crème
paper: '#ffffff'
```

### Modifier le preloader

Le preloader est défini inline dans `index.html` (CSS pur, pas de JS). Les classes `.pl-brand`, `.pl-bar`, `.pl-text` sont personnalisables. Le mode light/dark est géré via `@media (prefers-color-scheme)`.

### Ajouter une langue

1. Créer `src/locales/xx/translation.json`
2. Ajouter la langue dans `src/i18n.js`
3. Ajouter les champs `description_xx` dans les données backend

---

## Licence

MIT — Libre d'utilisation, modification et distribution.

---

Développé avec ☕ par **Amar Syll** · [amarsyll.pro](https://amarsyll.pro)