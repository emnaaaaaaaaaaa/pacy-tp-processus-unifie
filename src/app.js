
import Fastify from "fastify";
import { verifierPrescriptionController } from "./controllers/prescriptionController.js";
import { autoriserRoles } from "./middlewares/verifierRole.js";

export function construireApp() {
  const app = Fastify();

  // Route de vérification d'une ordonnance
  // Réservée aux pharmaciens et aux médecins (US2.2)
  app.get(
    "/prescriptions/:id/verify",
    { preHandler: autoriserRoles(["pharmacien", "medecin"]) },
    verifierPrescriptionController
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
