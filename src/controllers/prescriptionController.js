
import { verifierOrdonnance } from "../services/prescriptionService.js";

export async function verifierPrescriptionController(request, reply) {
  // Récupérer l'identifiant depuis l'URL
  const { id } = request.params;

  // Appeler le Service
  const resultat = verifierOrdonnance(id);

  // Renvoyer une erreur si la délivrance est refusée
  if (!resultat.autorisee) {
    return reply.code(400).send(resultat);
  }

  // Renvoyer le résultat si les contrôles réussissent
  return reply.code(200).send(resultat);
}
