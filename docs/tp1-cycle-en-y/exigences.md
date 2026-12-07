# TP2 — Exigences de Pacy

| Exigences fonctionnelles | Exigences techniques |
| --- | --- |
| **EF1 (UC1)** — Le médecin et le pharmacien s'inscrivent ; leur statut professionnel est vérifié avant tout accès aux ordonnances. | **ET1 Sécurité** — Authentification Supabase Auth (JWT) et contrôle d'accès par rôle (patient, médecin, pharmacien) sur chaque route Fastify. |
| **EF2 (UC2)** — Patient, médecin et pharmacien s'authentifient pour accéder à leur espace. | **ET2 Sécurité / données de santé** — Aucune donnée médicale nominative sur la blockchain : seuls un hash de l'ordonnance et l'identifiant du token y sont écrits ; le détail reste dans Supabase (RGPD). |
| **EF3 (UC3)** — Le patient présente un QR code dynamique qui permet au médecin ou au pharmacien de l'identifier. | **ET3 Sécurité** — QR code signé, à durée de validité courte (cible : 60 s) et à usage unique. |
| **EF4 (UC4)** — Le médecin crée une ordonnance (médicament, posologie, renouvellements, date d'expiration) et le token associé est émis (mint) sur Cardano. | **ET4 Intégration** — Smart contract Aiken (politique de mint + validateur de délivrance) sur le testnet Cardano ; transactions construites par le backend. |
| **EF5 (UC5)** — Le pharmacien vérifie l'ordonnance et enregistre la délivrance ; les renouvellements restants diminuent de 1, le token est brûlé (burn) à la dernière délivrance. | **ET5 Fiabilité** — Pas de double délivrance simultanée : l'état de l'ordonnance est porté par un UTxO, consommable une seule fois (modèle eUTxO). |
| **EF6 (UC5)** — La délivrance est refusée si l'ordonnance est expirée, épuisée ou si le pharmacien n'est pas autorisé. | **ET6 Performance** — Vérification d'une ordonnance en moins de 2 s ; confirmation on-chain d'environ un bloc Cardano (~20 s), affichée « en attente de confirmation ». |
| **EF7 (UC6)** — Chaque acteur consulte les ordonnances et l'historique des délivrances qui le concernent. | **ET7 Plateforme et déploiement** — Next.js (web responsive) sur Vercel, Fastify (Node.js) sur Railway, Supabase (PostgreSQL), Raspberry Pi comme poste de scan QR, CI GitHub Actions à chaque push. |

Le cycle en Y est dans [`y-2tup.puml`](y-2tup.puml) (rendu : [`y-2tup.png`](y-2tup.png)).
