import { useProducts } from '../context/ProductsContext'
import ProductCard from '../components/ProductCard'
import './Shop.css'

function Shop() {
  const { products } = useProducts()

  return (
    <main className="shop">
      <h1 className="shop-title">Boutique</h1>

      <div className="shop-grid">
        {products.map((produit) => (
          <ProductCard key={produit.id} produit={produit} />
        ))}
      </div>
    </main>
  )
}

export default Shop