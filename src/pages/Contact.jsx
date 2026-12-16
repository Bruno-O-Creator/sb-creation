import { useState } from 'react'
import { MessageCircle, Phone, MapPin, Clock } from 'lucide-react'
import { config } from '../data/config'
import './Contact.css'

function Contact() {
  const [nom, setNom] = useState('')
  const [message, setMessage] = useState('')
  const [erreur, setErreur] = useState('')

  function envoyer(e) {
    e.preventDefault()
    if (!nom.trim() || !message.trim()) {
      setErreur('Merci de remplir ton nom et ton message.')
      return
    }
    setErreur('')
    const texte = `Bonjour ${config.nomBoutique}, je m'appelle ${nom.trim()}.\n\n${message.trim()}`
    const lien = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(texte)}`
    window.open(lien, '_blank')
  }

  return (
    <main className="contact">
      <h1 className="contact-titre">Contact</h1>
      <p className="contact-intro">
        Une question sur un produit, une taille, la livraison ? Écris-nous,
        on te répond sur WhatsApp.
      </p>

      <a
        className="contact-whatsapp"
        href={`https://wa.me/${config.whatsapp}`}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={22} />
        Discuter sur WhatsApp
      </a>

      <div className="contact-infos">
        <p><Phone size={18} /> {config.telephone}</p>
        <p><MapPin size={18} /> {config.ville}</p>
        <p><Clock size={18} /> {config.horaires}</p>
      </div>

      <form className="contact-form" onSubmit={envoyer}>
        <h2>Envoyer un message</h2>
        <input
          type="text"
          placeholder="Ton nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />
        <textarea
          rows="5"
          placeholder="Ton message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        {erreur && <p className="contact-erreur">{erreur}</p>}
        <button type="submit">Envoyer sur WhatsApp</button>
      </form>
    </main>
  )
}

export default Contact