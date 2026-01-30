# Propale Landing - Application de Landing Pages Client

Application Next.js pour générer des landing pages personnalisées pour les propositions commerciales.

## Installation

1. **Installer Node.js** (si pas déjà fait)
   - Télécharger depuis https://nodejs.org/
   - Ou avec Homebrew : `brew install node`

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

4. **Ouvrir dans le navigateur**
   - Page d'accueil : http://localhost:3000
   - Page client : http://localhost:3000/inet-process

## Structure du projet

```
src/
├── app/
│   ├── [client]/          # Pages dynamiques par client
│   │   └── page.tsx
│   ├── globals.css        # Styles globaux
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil (liste des clients)
│   └── not-found.tsx      # Page 404
├── components/            # Composants React réutilisables
├── data/
│   └── clients/           # Fichiers JSON de configuration par client
│       └── inet-process.json
├── lib/
│   └── clients.ts         # Utilitaires pour charger les configs
└── types/
    └── index.ts           # Types TypeScript
```

## Ajouter un nouveau client

1. Créer un fichier JSON dans `src/data/clients/nouveau-client.json`
2. Copier la structure de `inet-process.json` et personnaliser :
   - `slug` : identifiant URL (ex: "nouveau-client")
   - `clientName` : nom du client
   - `contactName` : nom du coach/contact
   - `meetingDate` : date de la rencontre
   - `colors` : couleurs personnalisées
   - `content` : contenu de la proposition

3. La page sera automatiquement disponible à `/nouveau-client`

## Personnalisation des couleurs

Dans le fichier JSON du client, modifier :

```json
{
  "colors": {
    "primary": "#2563eb",   // Couleur principale (bleu par défaut)
    "accent": "#10b981"     // Couleur d'accent (vert par défaut)
  }
}
```

## Fonctionnalités

- ✅ Sections dépliables avec animations
- ✅ Design responsive (mobile-first)
- ✅ Zone de notes client (sauvegarde locale)
- ✅ Timeline des modules de formation
- ✅ Bloc pricing avec détails
- ✅ KPIs clients avec cartes
- ✅ Liens vers ressources externes
- ✅ Placeholder pour futurs tableaux de suivi
- ✅ Personnalisation des couleurs par client

## Commandes disponibles

```bash
npm run dev     # Serveur de développement
npm run build   # Build de production
npm run start   # Lancer la version build
npm run lint    # Vérification du code
```

## Évolutions futures possibles

- [ ] Intégration Notion API pour synchronisation automatique
- [ ] Backend pour sauvegarder les notes client côté serveur
- [ ] Système d'acceptation/validation de propale
- [ ] Analytics de consultation
- [ ] Export PDF de la propale
- [ ] Signature électronique
