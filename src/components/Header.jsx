import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import './Header.css'

function Header() {
  const { nombreArticles } = useCart()
  const [ouvert, setOuvert] = useState(false)
  const location = useLocation()

  // Fermer le menu quand on change de page
  useEffect(() => {
    setOuvert(false)
  }, [location.pathname])

  // Empêcher le défilement de la page quand le menu est ouvert
  useEffect(() => {
    document.body.style.overflow = ouvert ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [ouvert])

  return (
    <>
      <header className="header">
        <button
          className="header-menu-btn"
          onClick={() => setOuvert(true)}
          aria-label="Ouvrir le menu"
        >
          <Menu size={26} />
        </button>

        <Link to="/" className="header-logo">
          <span className="logo-sb">SB</span>
          <span className="logo-creation">CREATION</span>
        </Link>

        <nav className="header-nav">
          <Link to="/">Accueil</Link>
          <Link to="/boutique">Boutique</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="header-actions">
          <button aria-label="Rechercher">
            <Search size={22} />
          </button>
          <button aria-label="Favoris">
            <Heart size={22} />
          </button>
          <Link to="/panier" className="header-panier" aria-label="Panier">
            <ShoppingBag size={22} />
            {nombreArticles > 0 && (
              <span className="panier-badge">{nombreArticles}</span>
            )}
          </Link>
        </div>
      </header>

      <div
        className={ouvert ? 'menu-fond ouvert' : 'menu-fond'}
        onClick={() => setOuvert(false)}
      />

      <aside className={ouvert ? 'menu-mobile ouvert' : 'menu-mobile'}>
        <button
          className="menu-fermer"
          onClick={() => setOuvert(false)}
          aria-label="Fermer le menu"
        >
          <X size={28} />
        </button>

        <nav className="menu-liens">
          <Link to="/">Accueil</Link>
          <Link to="/boutique">Boutique</Link>
          <Link to="/panier">Panier</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <p className="menu-slogan">Le style à portée de main</p>
      </aside>
    </>
  )
}

export default Header