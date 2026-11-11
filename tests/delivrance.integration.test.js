
import test from "node:test";
import assert from "node:assert/strict";

import { construireApp } from "../src/app.js";
import { trouverPrescription } from "../src/repositories/prescriptionRepository.js";

test("UC5 - Délivrance complète", async () => {
  const app = construireApp();

  // Sauvegarder l'état initial pour isoler le test
  const ordonnance = trouverPrescription("123");
  const valeurInitiale = ordonnance.delivrancesRestantes;

  try {
    // Préparer le scénario : 2 délivrances autorisées
    ordonnance.delivrancesRestantes = 2;

    // Première délivrance : 2 -> 1
    const reponse1 = await app.inject({
      method: "POST",
      url: "/prescriptions/123/deliver"
    });

    assert.equal(reponse1.statusCode, 200);
    assert.equal(reponse1.json().delivrancesRestantes, 1);
    assert.equal(trouverPrescription("123").delivrancesRestantes, 1);

    // Deuxième délivrance : 1 -> 0
    const reponse2 = await app.inject({
      method: "POST",
      url: "/prescriptions/123/deliver"
    });

    assert.equal(reponse2.statusCode, 200);
    assert.equal(reponse2.json().delivrancesRestantes, 0);

    // Troisième délivrance : refusée
    const reponse3 = await app.inject({
      method: "POST",
      url: "/prescriptions/123/deliver"
    });

    assert.equal(reponse3.statusCode, 400);
    assert.equal(reponse3.json().autorisee, false);
    assert.equal(trouverPrescription("123").delivrancesRestantes, 0);

  } finally {
    // Restaurer les données après le test
    ordonnance.delivrancesRestantes = valeurInitiale;
    await app.close();
  }
});
