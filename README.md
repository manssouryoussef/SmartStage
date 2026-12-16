# SmartStage

TP integrateur - M117 Architecture Web pour IA - EST Beni Mellal - Bachelor 2IADS

**Nom et prenom :** _A COMPLETER_

Application de consultation et de gestion des offres de stage (CRUD complet).

## Architecture

```
React (Vite + Tailwind v4)
   |  HTTP / JSON (fetch)
   v
NestJS 11 : StagesController -> StagesService
   |
   v
Prisma 6 (ORM)
   |  SQL
   v
MySQL (base "smartstage", XAMPP)
```

## Structure du projet

```
SmartStage/
├── backend/
│   ├── prisma/schema.prisma     # modele Stage -> table "stages"
│   ├── prisma/seed.sql          # 6 offres initiales
│   └── src/
│       ├── prisma/              # PrismaModule + PrismaService
│       └── stages/              # StagesModule, Controller, Service, DTO
└── frontend/
    └── src/
        ├── components/          # Header, StageCard, StageDetails, StageForm
        ├── data/stages.js       # donnees simulees (etape 3)
        └── services/stageService.js   # appels HTTP vers l'API
```

## Prerequis

- Node.js 22 LTS
- pnpm 10 (`npm install -g pnpm@10`)
- XAMPP (Apache + MySQL) et phpMyAdmin

## Installation et lancement

### 1. Base de donnees

1. Demarrer **Apache** et **MySQL** dans XAMPP.
2. Ouvrir phpMyAdmin (`http://localhost/phpmyadmin`).
3. Creer une base **vide** nommee `smartstage` (aucune table : Prisma la cree).

### 2. Backend

```bash
cd backend
pnpm install
cp .env.example .env          # adapter DATABASE_URL si besoin
pnpm prisma db push           # cree la table "stages" a partir du modele Prisma
pnpm prisma generate          # genere le client Prisma
pnpm start:dev                # API sur http://localhost:3000
```

> Alternative avec migrations : `pnpm prisma migrate dev --name init`
> (a la place de `db push`) ; publier alors le dossier `prisma/migrations`.

Verifier dans phpMyAdmin que la table `stages` existe, puis inserer les donnees
initiales : onglet **SQL** de la base `smartstage`, coller le contenu de
`backend/prisma/seed.sql` (ou utiliser l'onglet **Inserer**).

### 3. Frontend

```bash
cd frontend
pnpm install
cp .env.example .env          # VITE_API_URL=http://localhost:3000
pnpm dev                      # application sur http://localhost:5173
```

## Routes de l'API

| Methode | Route                  | Fonctionnalite       |
|---------|------------------------|----------------------|
| GET     | /stages                | Liste des offres     |
| GET     | /stages/:id            | Details d'une offre  |
| GET     | /stages/ville/:ville   | Filtrage par ville   |
| POST    | /stages                | Ajout                |
| PATCH   | /stages/:id            | Modification         |
| DELETE  | /stages/:id            | Suppression          |

Un identifiant inexistant renvoie une erreur **404**, un identifiant non numerique
une erreur **400**.

Exemple de corps pour `POST /stages` :

```json
{
  "titre": "Stage DevOps",
  "entreprise": "CloudTech",
  "ville": "Rabat",
  "domaine": "Infrastructure",
  "duree": "2 mois",
  "description": "Mise en place d'un pipeline CI/CD."
}
```

## Fonctionnalites du frontend

- Liste des offres en cartes, responsive (1, 2 ou 3 colonnes)
- Recherche par titre, filtre par ville, bouton de reinitialisation
- Compteur de resultats et message si aucun resultat
- Details d'une offre (fenetre modale)
- Ajout, modification et suppression (avec confirmation)
- Gestion des erreurs (serveur indisponible, offre introuvable)

## Captures d'ecran

