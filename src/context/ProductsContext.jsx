import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { supabase } from '../supabase'

const ProductsContext = createContext()

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([])
  const [chargement, setChargement] = useState(true)
  const location = useLocation()

  const recharger = useCallback(async () => {
    const { data, error } = await supabase
      .from('produits')
      .select('*')
      .order('id')

    if (error) {
      console.error('Erreur Supabase :', error.message)
    } else {
      setProducts(data)
    }
    setChargement(false)
  }, [])

  // 1. À chaque changement de page
  useEffect(() => {
    recharger()
  }, [location.pathname, recharger])

  // 2. Quand le client revient sur l'onglet
  useEffect(() => {
    function auRetour() {
      if (document.visibilityState === 'visible') recharger()
    }
    document.addEventListener('visibilitychange', auRetour)
    return () => document.removeEventListener('visibilitychange', auRetour)
  }, [recharger])

    // 3. Temps réel : dès qu'un produit change dans la base
  useEffect(() => {
    const canal = supabase
      .channel('produits-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'produits' }, () => {
        recharger()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(canal)
    }
  }, [recharger])

  return (
    <ProductsContext.Provider value={{ products, chargement, recharger }}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  return useContext(ProductsContext)
}