import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [panier, setPanier] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem('sb-panier')
      return sauvegarde ? JSON.parse(sauvegarde) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('sb-panier', JSON.stringify(panier))
  }, [panier])

  function ajouterAuPanier(produit, taille, quantite) {
    setPanier((ancien) => {
      const existant = ancien.find(
        (l) => l.id === produit.id && l.taille === taille
      )
      if (existant) {
        return ancien.map((l) =>
          l === existant
            ? { ...l, quantite: Math.min(produit.stock, l.quantite + quantite) }
            : l
        )
      }
      return [
        ...ancien,
        {
          id: produit.id,
          nom: produit.nom,
          prix: produit.prix,
          image: produit.image,
          stock: produit.stock,
          taille,
          quantite,
        },
      ]
    })
  }

  function changerQuantite(id, taille, quantite) {
    setPanier((ancien) =>
      ancien.map((l) =>
        l.id === id && l.taille === taille
          ? { ...l, quantite: Math.max(1, Math.min(l.stock, quantite)) }
          : l
      )
    )
  }

  function retirer(id, taille) {
    setPanier((ancien) =>
      ancien.filter((l) => !(l.id === id && l.taille === taille))
    )
  }

  function viderPanier() {
    setPanier([])
  }

  const total = panier.reduce((somme, l) => somme + l.prix * l.quantite, 0)
  const nombreArticles = panier.reduce((somme, l) => somme + l.quantite, 0)

  return (
    <CartContext.Provider
      value={{
        panier,
        total,
        nombreArticles,
        ajouterAuPanier,
        changerQuantite,
        retirer,
        viderPanier,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}