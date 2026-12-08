// US2.2 (PACY-15) - Contrôle d'accès par rôle
// Le rôle est lu dans l'en-tête "x-role" en attendant l'authentification
// Supabase (US2.1, PACY-14), qui le fournira à partir du jeton JWT.

const ROLES_VALIDES = ["patient", "medecin", "pharmacien"];

export function autoriserRoles(rolesAutorises) {
  return async function verifierRole(request, reply) {
    const role = request.headers["x-role"];

    // Aucun rôle ou rôle inconnu : utilisateur non authentifié
    if (!role || !ROLES_VALIDES.includes(role)) {
      return reply.code(401).send({
        autorisee: false,
        motif: "Utilisateur non authentifié"
      });
    }

    // Rôle connu mais non autorisé pour cette route
    if (!rolesAutorises.includes(role)) {
      return reply.code(403).send({
        autorisee: false,
        motif: "Accès refusé pour le rôle " + role
      });
    }
  };
}
