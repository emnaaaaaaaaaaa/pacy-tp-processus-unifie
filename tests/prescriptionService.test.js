
import test from "node:test";
import assert from "node:assert/strict";

import {
  verifierOrdonnance
} from "../src/services/prescriptionService.js";

test("UC5 - Ordonnance valide", () => {
  const resultat = verifierOrdonnance("123");

  assert.equal(resultat.autorisee, true);
});

test("UC5 - Ordonnance expirée", () => {
  const resultat = verifierOrdonnance("124");

  assert.equal(resultat.autorisee, false);
  assert.equal(resultat.motif, "Ordonnance expirée");
});

test("UC5 - Délivrances épuisées", () => {
  const resultat = verifierOrdonnance("125");

  assert.equal(resultat.autorisee, false);
  assert.equal(resultat.motif, "Délivrances épuisées");
});
