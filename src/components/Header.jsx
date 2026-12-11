import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import { Search, ShoppingBag, Heart, Menu } from 'lucide-react'
import './Header.css'

function Header() {
    const { nombreArticles } = useCart()
  return (
    <header className="header">
      <button className="header-menu-btn">
        <Menu size={24} />
      </button>

      <Link to="/" className="header-logo">
        <img src="/logo.png" alt="SB CREATION" />
      </Link>

      <nav className="header-nav">
        <Link to="/">Accueil</Link>
        <Link to="/boutique">Boutique</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="header-actions">
        <button>
          <Search size={22} />
        </button>
        <button>
          <Heart size={22} />
        </button>
        <Link to="/panier" className="header-panier">
            <ShoppingBag size={22} />
            {nombreArticles > 0 && <span className="panier-badge">{nombreArticles}</span>}
        </Link>
      </div>
    </header>
  )
}

export default Header