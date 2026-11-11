
import {
  trouverPrescription,
  mettreAJourPrescription
} from "../repositories/prescriptionRepository.js";

// Vérifier si une ordonnance autorise une délivrance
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

// Confirmer la délivrance d'un médicament
export function delivrerMedicament(id) {
  // 1. Vérifier que la délivrance est autorisée
  const verification = verifierOrdonnance(id);

  if (!verification.autorisee) {
    return verification;
  }

  // 2. Récupérer l'ordonnance
  const ordonnance = trouverPrescription(id);

  // 3. Diminuer les délivrances restantes de 1
  const nouvellesRestantes =
    ordonnance.delivrancesRestantes - 1;

  // 4. Enregistrer la nouvelle valeur
  const ordonnanceMiseAJour = mettreAJourPrescription(id, {
    delivrancesRestantes: nouvellesRestantes
  });

  // 5. Confirmer la délivrance
  return {
    autorisee: true,
    message: "Médicament délivré avec succès",
    delivrancesRestantes: ordonnanceMiseAJour.delivrancesRestantes
  };
}
