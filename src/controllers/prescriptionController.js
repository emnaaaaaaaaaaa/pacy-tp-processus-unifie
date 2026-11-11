
import {
  verifierOrdonnance,
  delivrerMedicament
} from "../services/prescriptionService.js";

// 1. Vérifier si une ordonnance autorise une délivrance
export async function verifierPrescriptionController(request, reply) {
  // Récupérer l'identifiant depuis l'URL
  const { id } = request.params;

  // Appeler le Service pour vérifier l'ordonnance
  const resultat = verifierOrdonnance(id);

  // Renvoyer une erreur si la délivrance est refusée
  if (!resultat.autorisee) {
    return reply.code(400).send(resultat);
  }

  // Renvoyer le résultat si les contrôles réussissent
  return reply.code(200).send(resultat);
}

// 2. Confirmer la délivrance d'un médicament
export async function delivrerPrescriptionController(request, reply) {
  // Récupérer l'identifiant depuis l'URL
  const { id } = request.params;

  // Appeler le Service pour enregistrer la délivrance
  const resultat = delivrerMedicament(id);

  // Renvoyer une erreur si la délivrance est refusée
  if (!resultat.autorisee) {
    return reply.code(400).send(resultat);
  }

  // Renvoyer la confirmation de délivrance
  return reply.code(200).send(resultat);
}
