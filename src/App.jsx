import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import NewReservation from './pages/NewReservation'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/cadastro" element={<NewReservation />} />
        <Route path="*" element={<Dashboard />} />
      </Route>
    </Routes>
  )
}
