import { supabase } from '../supabase'

export async function chargerCommandes() {
  const { data, error } = await supabase
    .from('commandes')
    .select('*, commande_lignes(*)')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data
}

export async function changerStatut(id, statut) {
  const { data, error } = await supabase
    .from('commandes')
    .update({ statut })
    .eq('id', id)
    .select()

  if (error) throw new Error(error.message)

  if (!data || data.length === 0) {
    throw new Error('Changement refusé par la base (droits admin ?)')
  }

  return data[0]
}

export async function chargerProduits() {
  const { data, error } = await supabase
    .from('produits')
    .select('*')
    .order('stock', { ascending: true })

  if (error) throw new Error(error.message)
  return data
}

export async function envoyerPhoto(fichier) {
  const extension = fichier.name.split('.').pop().toLowerCase()
  const nom = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`

  const { error } = await supabase.storage
    .from('produits')
    .upload(nom, fichier, { cacheControl: '31536000' })

  if (error) throw new Error(error.message)

  const { data } = supabase.storage.from('produits').getPublicUrl(nom)
  return data.publicUrl
}

export async function ajouterProduit(produit) {
  const { data, error } = await supabase
    .from('produits')
    .insert(produit)
    .select()

  if (error) throw new Error(error.message)
  return data[0]
}

export async function modifierProduit(id, champs) {
  const { data, error } = await supabase
    .from('produits')
    .update(champs)
    .eq('id', id)
    .select()

  if (error) throw new Error(error.message)
  if (!data || data.length === 0) throw new Error('Modification refusée (droits admin ?)')
  return data[0]
}

export async function supprimerProduit(id) {
  const { error } = await supabase.from('produits').delete().eq('id', id)
  if (error) throw new Error(error.message)
}