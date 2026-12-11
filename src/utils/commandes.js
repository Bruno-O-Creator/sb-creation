import { supabase } from '../supabase'

export async function enregistrerCommande(client, panier) {
  const lignes = panier.map((l) => ({
    id: l.id,
    taille: l.taille,
    quantite: l.quantite,
  }))

  const { data, error } = await supabase.rpc('creer_commande', {
    p_nom: client.nom,
    p_telephone: client.telephone,
    p_adresse: client.adresse,
    p_lignes: lignes,
  })

  if (error) {
    throw new Error(error.message)
  }

  return data
}