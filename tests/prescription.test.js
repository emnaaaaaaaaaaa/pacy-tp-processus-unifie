
import test from "node:test";
import assert from "node:assert/strict";
import { construireApp } from "../src/app.js";

test("UC5 - Une ordonnance valide est autorisable", async () => {
  const app = construireApp();

  const response = await app.inject({
    method: "GET",
    url: "/prescriptions/123/verify",
    headers: { "x-role": "pharmacien" }
  });

  assert.equal(response.statusCode, 200);

  const resultat = response.json();

  assert.equal(resultat.autorisee, true);
  assert.equal(resultat.delivrancesRestantes, 2);

  await app.close();
});

test("UC5 - Une ordonnance expirée est refusée", async () => {
  const app = construireApp();

  const response = await app.inject({
    method: "GET",
    url: "/prescriptions/124/verify",
    headers: { "x-role": "pharmacien" }
  });

  assert.equal(response.statusCode, 400);
  assert.equal(response.json().autorisee, false);

  await app.close();
});

test("UC5 - Une ordonnance épuisée est refusée", async () => {
  const app = construireApp();

  const response = await app.inject({
    method: "GET",
    url: "/prescriptions/125/verify",
    headers: { "x-role": "pharmacien" }
  });

  assert.equal(response.statusCode, 400);
  assert.equal(response.json().autorisee, false);

  await app.close();
});
