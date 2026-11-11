
const prescriptions = [
  {
    id: "123",
    expiration: "2027-01-30",
    delivrancesRestantes: 2,
    authentique: true
  },
  {
    id: "124",
    expiration: "2026-01-01",
    delivrancesRestantes: 3,
    authentique: true
  },
  {
    id: "125",
    expiration: "2027-01-30",
    delivrancesRestantes: 0,
    authentique: true
  }
];

export function trouverPrescription(id) {
  return prescriptions.find(p => p.id === id);
}


export function mettreAJourPrescription(id, nouvellesDonnees) {
  const prescription = prescriptions.find(p => p.id === id);

  if (!prescription) {
    return null;
  }

  Object.assign(prescription, nouvellesDonnees);

  return prescription;
}

