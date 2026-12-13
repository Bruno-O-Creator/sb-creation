import { Link } from 'react-router-dom'
import { categories } from '../data/categories'
import './Categories.css'

function Categories() {
  return (
    <section className="categories">
      <h2 className="categories-title">Nos catégories</h2>

      <div className="categories-grid">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/boutique/${cat.slug}`}
            className="categorie-card"
          >
            <img src={cat.image} alt={cat.nom} loading="lazy" />
            <span className="categorie-nom">{cat.nom}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Categories