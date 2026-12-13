import Hero3D from './Hero3D'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import './Hero.css'

function Hero() {
  const ref = useRef(null)

  useGSAP(() => {
    console.log('GSAP Hero démarré')
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduit) return

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.hero-tag', { y: 20, opacity: 0, duration: 0.6 })
      .from('.hero-title', { y: 50, opacity: 0, duration: 0.9 }, '-=0.3')
      .from('.hero-text', { y: 30, opacity: 0, duration: 0.7 }, '-=0.5')
      .from('.hero-btn', { y: 20, opacity: 0, scale: 0.9, duration: 0.6 }, '-=0.4')
  }, { scope: ref })

  return (
    <section className="hero" ref={ref}>
      <Hero3D />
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