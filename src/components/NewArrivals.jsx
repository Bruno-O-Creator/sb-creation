import { useProducts } from '../context/ProductsContext'
import ProductCard from './ProductCard'
import './NewArrivals.css'

function NewArrivals() {
  const { products } = useProducts()
  const nouveautes = products.filter((p) => p.nouveau)

  return (
    <section className="new-arrivals">
      <h2 className="new-arrivals-title">Nouveautés</h2>

      <div className="products-grid">
        {nouveautes.map((produit) => (
          <ProductCard key={produit.id} produit={produit} />
        ))}
      </div>
    </section>
  )
}
export default NewArrivals