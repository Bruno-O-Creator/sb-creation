import { useProducts } from '../context/ProductsContext'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import './Shop.css'

function Shop() {
  const { products } = useProducts()

  return (
    <main className="shop">
      <h1 className="shop-title">Boutique</h1>

      <div className="shop-grid">
        {products.map((produit, i) => (
          <Reveal key={produit.id} delay={(i % 4) * 0.08}>
            <ProductCard produit={produit} />
          </Reveal>
        ))}
      </div>
    </main>
  )
}

export default Shop