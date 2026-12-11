import { Link } from 'react-router-dom'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">Nouvelle collection</p>
        <h1 className="hero-title">
          Le style à <span>portée de main</span>
        </h1>
        <p className="hero-text">
          Vêtements, chaussures, sacs, montres et accessoires.
          Commande en quelques clics, on te répond sur WhatsApp.
        </p>
        <Link to="/boutique" className="hero-btn">
          Découvrir la boutique
        </Link>
      </div>
    </section>
  )
}

export default Hero