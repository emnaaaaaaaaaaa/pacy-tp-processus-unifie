import test from "node:test";
import assert from "node:assert/strict";
import { construireApp } from "../src/app.js";

// US2.2 (PACY-15) - Contrôle d'accès par rôle

test("US2.2 - Un patient ne peut pas vérifier une ordonnance (403)", async () => {
  const app = construireApp();

  const response = await app.inject({
    method: "GET",
    url: "/prescriptions/123/verify",
    headers: { "x-role": "patient" }
  });

  assert.equal(response.statusCode, 403);
  assert.equal(response.json().autorisee, false);

  await app.close();
});

test("US2.2 - Sans rôle, l'accès est refusé (401)", async () => {
  const app = construireApp();

  const response = await app.inject({
    method: "GET",
    url: "/prescriptions/123/verify"
  });

  assert.equal(response.statusCode, 401);

  await app.close();
});

test("US2.2 - Un pharmacien peut vérifier une ordonnance (200)", async () => {
  const app = construireApp();

  const response = await app.inject({
    method: "GET",
    url: "/prescriptions/123/verify",
    headers: { "x-role": "pharmacien" }
  });

  assert.equal(response.statusCode, 200);

  await app.close();
});

test("US2.2 - Un médecin peut vérifier une ordonnance (200)", async () => {
  const app = construireApp();

  const response = await app.inject({
    method: "GET",
    url: "/prescriptions/123/verify",
    headers: { "x-role": "medecin" }
  });

  assert.equal(response.statusCode, 200);

  await app.close();
});
