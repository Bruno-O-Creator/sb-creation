import { config } from '../data/config'

export function construireLienWhatsApp(client, panier, total, numero) {
  const lignes = panier.map((l) => {
    const taille = l.taille ? ` (taille ${l.taille})` : ''
    const sousTotal = (l.prix * l.quantite).toLocaleString('fr-FR')
    return `• ${l.quantite} x ${l.nom}${taille} = ${sousTotal} ${config.devise}`
  })

  const message = [
    `Bonjour ${config.nomBoutique}, je souhaite passer commande n°${numero} :`,
    '',
    ...lignes,
    '',
    `Total : ${total.toLocaleString('fr-FR')} ${config.devise}`,
    '',
    `Nom : ${client.nom}`,
    `Téléphone : ${client.telephone}`,
    `Adresse de livraison : ${client.adresse}`,
  ].join('\n')

  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`
}