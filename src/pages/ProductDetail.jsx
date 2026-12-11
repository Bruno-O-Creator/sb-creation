import { useCart } from '../context/CartContext'
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const { products, chargement } = useProducts()
  const produit = products.find((p) => p.id === Number(id))

  const [taille, setTaille] = useState('')
  const [quantite, setQuantite] = useState(1)
  const { ajouterAuPanier } = useCart()
const [ajoute, setAjoute] = useState(false)

function handleAjouter() {
  if (produit.tailles.length > 0 && !taille) {
    alert('Choisis une taille avant d’ajouter au panier.')
    return
  }
  ajouterAuPanier(produit, taille, quantite)
  setAjoute(true)
  setTimeout(() => setAjoute(false), 2000)
}
if (chargement) {
  return <main className="detail"><p>Chargement...</p></main>
}

  if (!produit) {
    return (
      <main className="detail">
        <p>Produit introuvable.</p>
        <Link to="/boutique" className="detail-retour">Retour à la boutique</Link>
      </main>
    )
  }

  return (
    <main className="detail">
      <Link to="/boutique" className="detail-retour">← Retour à la boutique</Link>

      <div className="detail-contenu">
        <div className="detail-image">
          <img src={produit.image} alt={produit.nom} />
        </div>

        <div className="detail-infos">
          <h1 className="detail-nom">{produit.nom}</h1>
          <p className="detail-prix">{produit.prix.toLocaleString('fr-FR')} FCFA</p>
          <p className="detail-couleur">Couleur : {produit.couleur}</p>

          {produit.tailles.length > 0 && (
            <div className="detail-bloc">
              <p className="detail-label">Taille</p>
              <div className="detail-tailles">
                {produit.tailles.map((t) => (
                  <button
                    key={t}
                    className={taille === t ? 'taille-btn actif' : 'taille-btn'}
                    onClick={() => setTaille(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="detail-bloc">
            <p className="detail-label">Quantité</p>
            <div className="detail-quantite">
              <button onClick={() => setQuantite(Math.max(1, quantite - 1))}>−</button>
              <span>{quantite}</span>
              <button onClick={() => setQuantite(Math.min(produit.stock, quantite + 1))}>+</button>
            </div>
            <p className="detail-stock">
              {produit.stock <= 3 ? `Plus que ${produit.stock} en stock` : 'En stock'}
            </p>
          </div>

          <button className="detail-ajouter" onClick={handleAjouter}>
            {ajoute ? '✓ Ajouté au panier' : 'Ajouter au panier'}
            </button>
        </div>
      </div>
    </main>
  )
}

export default ProductDetail