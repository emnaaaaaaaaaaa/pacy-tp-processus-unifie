
import { trouverPrescription } from "../repositories/prescriptionRepository.js";

export function verifierOrdonnance(id) {
  // 1. Récupérer l'ordonnance
  const ordonnance = trouverPrescription(id);

  // 2. Vérifier si elle existe
  if (!ordonnance) {
    return {
      autorisee: false,
      motif: "Ordonnance introuvable"
    };
  }

  // 3. Vérifier son authenticité
  if (!ordonnance.authentique) {
    return {
      autorisee: false,
      motif: "Ordonnance non authentique"
    };
  }

  // 4. Vérifier la date d'expiration
  const maintenant = new Date();
  const expiration = new Date(
    ordonnance.expiration + "T23:59:59"
  );

  if (maintenant > expiration) {
    return {
      autorisee: false,
      motif: "Ordonnance expirée"
    };
  }

  // 5. Vérifier les délivrances restantes
  if (ordonnance.delivrancesRestantes <= 0) {
    return {
      autorisee: false,
      motif: "Délivrances épuisées"
    };
  }

  // 6. Toutes les conditions sont respectées
  return {
    autorisee: true,
    motif: "Délivrance autorisable",
    delivrancesRestantes: ordonnance.delivrancesRestantes
  };
}
