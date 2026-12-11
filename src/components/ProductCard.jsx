import './ProductCard.css'
import { Link } from 'react-router-dom'


function ProductCard({ produit }) {
  return (
    <div className="product-card">
            <div className="product-image">
        <img src={produit.image} alt={produit.nom} loading="lazy" />
        {produit.stock === 0 && <span className="badge badge-rupture">Épuisé</span>}
        {produit.stock === 0 && <span className="badge badge-rupture">Épuisé</span>}
        {produit.stock > 0 && produit.stock <= 3 && (
          <span className="badge badge-stock">Plus que {produit.stock}</span>
        )}
        {produit.nouveau && produit.stock > 3 && (
          <span className="badge badge-nouveau">Nouveau</span>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-nom">{produit.nom}</h3>
        <p className="product-prix">{produit.prix.toLocaleString('fr-FR')} FCFA</p>
        {produit.stock === 0 ? (
  <button className="product-btn" disabled>Indisponible</button>
) : (
  <Link to={`/produit/${produit.id}`} className="product-btn">
    Voir le produit
  </Link>
)}
      </div>
    </div>
  )
}

export default ProductCard