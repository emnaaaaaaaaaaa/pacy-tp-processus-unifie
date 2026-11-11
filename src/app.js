
import Fastify from "fastify";

import {
  verifierPrescriptionController,
  delivrerPrescriptionController
} from "./controllers/prescriptionController.js";

export function construireApp() {
  const app = Fastify();

  // 1. Route pour vérifier une ordonnance
  app.get(
    "/prescriptions/:id/verify",
    verifierPrescriptionController
  );

  // 2. Route pour confirmer la délivrance d'un médicament
  app.post(
    "/prescriptions/:id/deliver",
    delivrerPrescriptionController
  );

  return app;
}

// Démarrage du serveur
if (process.argv[1] &&
    import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const app = construireApp();

  try {
    await app.listen({ port: 3000, host: "0.0.0.0" });
    console.log("Serveur Pacy démarré sur le port 3000");
  } catch (erreur) {
    app.log.error(erreur);
    process.exit(1);
  }
}
