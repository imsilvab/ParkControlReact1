import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ParkingContext = createContext(null)
const STORAGE_KEY = 'parkcontrol-reservas-v2'

export function ParkingProvider({ children }) {
  const [reservations, setReservations] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      const parsed = saved ? JSON.parse(saved) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations))
    } catch (error) {
      console.error('Não foi possível salvar as reservas no navegador:', error)
    }
  }, [reservations])

  const saveReservation = (data) => {
    const reservation = {
      ...data,
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      createdAt: new Date().toISOString(),
    }
    setReservations(current => [...current, reservation])
    console.log('Dados do formulário de reserva:', reservation)
    return reservation
  }

  const removeReservation = (id) => {
    setReservations(current => current.filter(item => item.id !== id))
  }

  const value = useMemo(() => ({ reservations, saveReservation, removeReservation }), [reservations])
  return <ParkingContext.Provider value={value}>{children}</ParkingContext.Provider>
}

export function useParking() {
  const context = useContext(ParkingContext)
  if (!context) throw new Error('useParking deve ser utilizado dentro de ParkingProvider')
  return context
}
