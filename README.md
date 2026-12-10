# Pacy — Ordonnances numériques sur Cardano

Projet réalisé à l'INSAT par **Emna Selmi** (Scrum Master), **Mariem Daoud** (Product Owner) et **Rayen Hanafi** (Developer), dans le cadre des TP *Processus unifié et approches agiles*.

Pacy est une plateforme de gestion des ordonnances numériques. Chaque ordonnance est émise comme un token sur la blockchain Cardano : elle ne peut être ni falsifiée, ni réutilisée dans plusieurs pharmacies. Le médecin et le pharmacien identifient le patient grâce à un QR code dynamique.

| Acteur | Rôle |
| --- | --- |
| Médecin | Scanne le QR code du patient et crée l'ordonnance (token) |
| Pharmacien | Scanne le QR code, vérifie l'ordonnance et délivre le médicament |
| Patient | Présente son QR code dynamique et consulte ses ordonnances |

## Livrables par TP

| TP | Sujet | Où le trouver |
| --- | --- | --- |
| TP1 | Processus unifié : vision, UC, priorisation, itérations, architecture de base | `docs/uml/`, `src/`, `tests/`, tag `v0.1-elaboration` |
| TP1 (suite) | Exigences fonctionnelles / techniques et cycle en Y (2TUP) | `docs/tp1-cycle-en-y/` |
| TP2 | Pilotage du projet avec Scrum et JIRA | `docs/tp2-scrum/` + projet JIRA **PACY** |

**Projet JIRA (Scrum)** : [insat-team-q6vh8yc2.atlassian.net — espace PACY](https://insat-team-q6vh8yc2.atlassian.net/jira/software/projects/PACY/boards/3)

## Les 6 cas d'utilisation

| UC | Cas d'utilisation | Epic JIRA | Branche |
| --- | --- | --- | --- |
| UC1 | S'inscrire et faire vérifier son statut professionnel | PACY-2 | `feature/uc1-inscription` |
| UC2 | S'authentifier | PACY-3 | `feature/uc2-authentification` |
| UC3 | Identifier le patient par QR code dynamique | PACY-4 | `feature/uc3-qr-code` |
| UC4 | Créer une ordonnance et son token Cardano | PACY-5 | `feature/uc4-prescription` |
| UC5 | Vérifier et délivrer un médicament (**UC à risque**) | PACY-6 | `feature/uc5-delivrance` |
| UC6 | Consulter les ordonnances et l'historique | PACY-7 | `feature/uc6-consultation` |

## Architecture

```
Frontend Next.js (Vercel)
        │  HTTPS + JWT
Backend Fastify (Railway)
   contrôleurs → services → repositories
        │                     │
  Supabase (Auth, PostgreSQL)   Cardano testnet (smart contracts Aiken)
```

Seule la couche *repository* accède aux données. Elle est aujourd'hui simulée (`prescriptionRepository.js`) ; brancher Supabase et Cardano ne changera ni les contrôleurs ni les services.

## Structure du dépôt

```
src/
  app.js                         serveur Fastify et routes
  controllers/                   couche contrôleur
  services/                      règles métier (vérification UC5)
  repositories/                  accès aux données (simulé)
  middlewares/verifierRole.js    contrôle d'accès par rôle (US2.2)
tests/                           tests automatisés (node:test)
docs/
  uml/                           cas d'utilisation, classes et séquence UC5 (PlantUML)
  tp1-cycle-en-y/                exigences et cycle en Y (2TUP)
  tp2-scrum/                     rapport Scrum + JIRA (PDF)
.github/workflows/ci.yml         intégration continue
```

## Lancer le projet

```bash
npm install
npm start        # serveur sur http://localhost:3000
npm test         # 7 tests
```

Exemple : vérifier une ordonnance en tant que pharmacien.

```bash
curl -H "x-role: pharmacien" http://localhost:3000/prescriptions/123/verify
```

| Rôle (`x-role`) | Réponse |
| --- | --- |
| `pharmacien` ou `medecin` | 200 ou 400 selon l'ordonnance |
| `patient` | 403 — accès refusé |
| aucun | 401 — non authentifié |

Le rôle est lu dans l'en-tête `x-role` en attendant l'authentification Supabase (US2.1, PACY-14).

## Suivi Scrum

| Sprint | Dates | Objectif | SP prévus | SP terminés |
| --- | --- | --- | --- | --- |
| Sprint 1 — Élaboration | 10–23 nov. 2026 | Vérification UC5 de bout en bout, en couches et testée en CI | 27 | 11 |
| Sprint 2 — Construction | 8–21 déc. 2026 | Authentification, QR code, ordonnance tokenisée | 34 | en cours |
| Sprint 3 — Construction et Transition | 5–18 janv. 2027 | Délivrance on-chain, consultation, déploiement, revue croisée | 29 | à venir |

Chaque commit porte la clé du ticket JIRA concerné (par exemple `PACY-15 feat(uc2): ...`).

## Jalons

| Phase | Jalon | Tag |
| --- | --- | --- |
| Inception | Vision et périmètre validés | `v0.1-inception` |
| Élaboration | Architecture de base exécutable | `v0.1-elaboration` ✅ |
| Construction | Fonctionnalités principales intégrées | `v0.1-construction` |
| Transition | Version finale validée | `v1.0-transition` |
