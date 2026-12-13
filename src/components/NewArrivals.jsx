import { useProducts } from '../context/ProductsContext'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import './NewArrivals.css'

function NewArrivals() {
  const { products } = useProducts()
  const nouveautes = products.filter((p) => p.nouveau)

  return (
    <section className="new-arrivals">
      <h2 className="new-arrivals-title">Nouveautés</h2>

      <div className="products-grid">
        {nouveautes.map((produit, i) => (
          <Reveal key={produit.id} delay={(i % 4) * 0.08}>
            <ProductCard produit={produit} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default NewArrivals