# Instructions Claude Design — Thèmes Dolibarr MyBotIA CRM

## Objectif

Créer **2 thèmes CSS** (Light + Dark) pour Dolibarr 23 (thème de base `eldy`), alignés sur le design system MyBotIA existant. Ces thèmes seront **partagés par tous les tenants Docker** via un volume commun — un seul fichier à maintenir, pas de CSS inline en base de données.

## Contexte technique

### Dolibarr 23 — Thème eldy

Dolibarr utilise le thème `eldy` avec des variables PHP dans `theme_vars.inc.php`. Le CSS custom s'injecte via :
- **Option 1 (recommandée)** : Fichier CSS dans `/var/www/html/custom/theme/` monté via volume Docker
- **Option 2** : `MAIN_IHM_CUSTOM_CSS` en base de données (à éviter — pas scalable, c'est ce qui a cassé le design)

### Sélecteurs Dolibarr à cibler

```
/* ===== STRUCTURE PAGE ===== */
#login_line1, .login_main_home          /* Page de login — fond */
.login_table                            /* Login box */
.login_table_title                      /* Titre sur login */
.login_table input[type="text/password"] /* Champs login */
.login_table input[type="submit"]       /* Bouton login */
.login_table_end_area                   /* Zone sous login (footer) */

/* ===== NAVIGATION ===== */
div.tmenu, .tmenu                       /* Top menu bar */
.tmenu .mainmenuaspan                   /* Labels menu top */
.tmenu a.tmenuimage                     /* Icônes menu top */
div.vmenu, .blockvmenu                  /* Sidebar gauche */
.menu_titre                             /* Titres sections sidebar */
.menu_contenu a                         /* Liens sidebar */

/* ===== CONTENU ===== */
.fiche                                  /* Conteneur principal */
.tabBar                                 /* Onglets */
.tabActive, .tabUnActive                /* Onglet actif/inactif */
.liste_titre td, .liste_titre th       /* Headers de tableaux */
.oddeven td                             /* Lignes de tableau */
.tabledatanoborder                      /* Tables sans bordure */
div.tabsAction                          /* Barre d'actions */

/* ===== BOUTONS ===== */
.butAction                              /* Bouton action principal */
.butActionDelete                        /* Bouton supprimer */
.button                                 /* Bouton générique */
.butActionRefused                       /* Bouton désactivé */

/* ===== FORMULAIRES ===== */
input, select, textarea                 /* Champs de formulaire */
.flat                                   /* Inputs style flat */

/* ===== BADGES & STATUTS ===== */
.badge                                  /* Badges génériques */
span.badgeneutral                       /* Badge neutre */
span.badgeclosure                       /* Badge fermé */

/* ===== TITRE PAGE ===== */
.titre, .fiche > .tabBar .titre         /* Titre principal */
.refid, .refidno                        /* Référence document */
```

## Design System MyBotIA — Tokens de référence

Source : `packages/mybotia-ui/src/theme-constants/mybotia-design-tokens.css`

### Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Brand Primary | `#6B46F5` | `#7B5EF7` | Boutons, accents, liens |
| Brand Hover | `#5637D4` | `#9278F9` | Hover states |
| Brand Light | `#DDD6FD` | `#2D1A90` | Backgrounds subtils |
| Cyan Accent | `#00C4CC` | `#22D3E3` | Accent secondaire, statuts |
| Success | `#10B981` | `#10B981` | Validé, payé |
| Warning | `#F59E0B` | `#F59E0B` | En attente, brouillon |
| Danger | `#EF4444` | `#EF4444` | Supprimer, erreur |

### Typographie

```css
--font-display: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
--font-body: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### Rayons de bordure

```
xs: 4px | sm: 6px | md: 10px | lg: 14px | xl: 20px
```

### Ombres (Light)

```css
shadow-sm: 0 2px 8px rgba(107,70,245,0.08), 0 1px 3px rgba(15,15,25,0.06);
shadow-md: 0 4px 16px rgba(107,70,245,0.12), 0 2px 6px rgba(15,15,25,0.08);
```

## Spécifications des 2 thèmes

### Thème LIGHT (`mybotia-light.css`)

```
Background body      : #FAFAF8
Sidebar              : rgba(248,247,255,0.95)
Top bar              : rgba(255,255,255,0.85) + backdrop-filter blur(12px)
Content bg           : #FFFFFF
Table headers        : #F5F3FF (brand-100) avec texte #301D8A (brand-800)
Table rows alternées : #FFFFFF / #FAFAFF
Table row hover      : #EDE9FF (brand-50 + léger violet)
Login bg             : gradient(135deg, #F5F3FF, #E0D9FD)
Login box            : white, radius 14px, shadow-lg
Bouton principal     : gradient(135deg, #6B46F5, #5637D4)
Liens                : #6B46F5
Titre page           : #301D8A (brand-800)
```

### Thème DARK (`mybotia-dark.css`)

```
Background body      : #0F0F12
Sidebar              : rgba(15,15,22,0.97)
Top bar              : rgba(15,15,22,0.90) + backdrop-filter blur(12px)
Content bg           : #1A1A24
Table headers        : #1E1161 (brand-100 dark) avec texte #E0D9FD
Table rows alternées : #1A1A24 / #16161F
Table row hover      : #2D1A90 (brand-200 dark)
Login bg             : gradient(135deg, #0F0F12, #1E1161)
Login box            : rgba(26,26,36,0.80), glassmorphism, radius 14px
Bouton principal     : gradient(135deg, #7B5EF7, #5637D4)
Liens                : #9278F9
Titre page           : #C4B5FC (brand-800 dark)
```

## Règles de design

1. **Police `Inter`** partout (body, inputs, menus, tables)
2. **Titre "MyBotIA" en `Orbitron`** (page login uniquement) via Google Fonts
3. **Coins arrondis** : `10px` pour les cards/modales, `6px` pour les inputs, `8px` pour les boutons
4. **Pas de `!important` abusif** — utiliser la spécificité CSS correctement
5. **Footer login** : "MyBotIA — Coach Digital Paris" en texte discret
6. **Favicon et logo** : déjà gérés par Nginx (redirect Cloudinary), ne pas toucher
7. **Glassmorphism** sur le login box en mode dark (backdrop-filter blur)
8. **Transitions** : `150ms ease` sur hover boutons/liens, `250ms` sur les cards
9. **Scrollbar stylée** : fine (6px), couleur brand avec opacité

## Livrables attendus

Créer dans `custom/theme/` du repo :

```
custom/theme/
├── mybotia-light.css        # Thème Light complet
├── mybotia-dark.css         # Thème Dark complet
├── mybotia-common.css       # Styles partagés (fonts, animations, reset)
└── README.md                # Doc d'installation
```

### Format CSS

Chaque fichier doit :
- Importer les Google Fonts (Inter, Orbitron, Plus Jakarta Sans)
- Être autonome (light ou dark fonctionne seul avec common)
- Commenter les sections par zone Dolibarr (login, nav, tables, etc.)
- Utiliser des CSS custom properties pour faciliter les ajustements

### Installation Docker

Le README doit documenter comment monter le volume :

```yaml
volumes:
  - ./custom/theme:/var/www/html/custom/theme:ro
```

Et activer via SQL :

```sql
-- Pour le thème light :
INSERT INTO llx_const (name, value, type, entity)
VALUES ('MAIN_IHM_PARAMS', 'theme/mybotia-light.css', 'chaine', 1)
ON DUPLICATE KEY UPDATE value = 'theme/mybotia-light.css';

-- Pour le thème dark :
INSERT INTO llx_const (name, value, type, entity)
VALUES ('MAIN_IHM_PARAMS', 'theme/mybotia-dark.css', 'chaine', 1)
ON DUPLICATE KEY UPDATE value = 'theme/mybotia-dark.css';
```

## Ce qu'il ne faut PAS faire

- Ne pas toucher aux fichiers PHP du thème eldy
- Ne pas injecter du CSS en base via `MAIN_IHM_CUSTOM_CSS` (c'est ce qui a cassé le design précédemment)
- Ne pas dupliquer le CSS par tenant — un seul set de fichiers, monté partout
- Ne pas utiliser de framework CSS externe (Bootstrap, Tailwind) — CSS pur uniquement
- Ne pas modifier les sélecteurs ID de Dolibarr (`#id_left`, `#id_right`, etc.) — ils changent entre versions

## Référence visuelle

Le design doit s'inspirer de l'esthétique du CRM Twenty/MyBotIA (app.mybotia.com) :
- Clean, moderne, beaucoup d'espace blanc (light) ou profondeur sombre (dark)
- Inspiré de Linear, Notion, Vercel Dashboard
- Pas de gradients criards — subtils et brand uniquement
- Ombres douces, pas de borders lourdes
