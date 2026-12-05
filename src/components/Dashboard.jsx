
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, CarFront, ParkingSquare, CheckCircle2, ArrowUpRight, Eye, Trash2, CircleParking } from 'lucide-react'
import { useParking } from '../context/ParkingContext'
import ReservationModal from '../components/ReservationModal'

const TOTAL_SPOTS = 20

export default function Dashboard() {
  const { reservations, removeReservation } = useParking()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const occupied = reservations.length
  const available = Math.max(TOTAL_SPOTS - occupied, 0)

  const reservationBySpot = new Map(
    reservations.map(item => [String(item.spot).padStart(2, '0'), item])
  )

  const filtered = useMemo(() => reservations.filter(item => {
    const term = search.toLowerCase()
    return [item.owner, item.plate, item.spot, item.model, item.apartment, item.block]
      .some(value => String(value).toLowerCase().includes(term))
  }), [reservations, search])

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza de que deseja remover esta reserva?')) {
      removeReservation(id)
      setSelected(null)
    }
  }

  return <>
    <div className="page-heading">
      <div>
        <div className="eyebrow">PAINEL DE CONTROLE</div>
        <h1>Visão geral</h1>
        <p>Acompanhe as vagas e gerencie as reservas do estacionamento.</p>
      </div>
      <Link to="/cadastro" className="btn btn-primary"><Plus size={18}/> Nova reserva</Link>
    </div>

    <section className="welcome-strip">
      <div>
        <span className="welcome-tag">PARKCONTROL DASHBOARD</span>
        <h2>Seu estacionamento, <em>sob controle.</em></h2>
        <p>Tenha uma visão rápida da ocupação e das reservas cadastradas.</p>
      </div>
      <div className="welcome-art">
        <div className="art-circle"><CarFront size={66}/></div>
        <span className="art-line line-one"/>
        <span className="art-line line-two"/>
      </div>
    </section>

    <section className="stats-grid">
      <article className="stat-card">
        <div className="stat-top"><span>Total de vagas</span><div className="stat-icon blue"><ParkingSquare size={19}/></div></div>
        <strong>{TOTAL_SPOTS}</strong><small>Capacidade do estacionamento</small>
      </article>
      <article className="stat-card">
        <div className="stat-top"><span>Vagas ocupadas</span><div className="stat-icon orange"><CarFront size={19}/></div></div>
        <strong>{occupied}</strong><small>Reservas cadastradas</small>
      </article>
      <article className="stat-card">
        <div className="stat-top"><span>Vagas disponíveis</span><div className="stat-icon green"><CheckCircle2 size={19}/></div></div>
        <strong>{available}</strong><small>Prontas para reserva</small>
      </article>
      <article className="stat-card">
        <div className="stat-top"><span>Ocupação atual</span><div className="stat-icon purple"><ArrowUpRight size={19}/></div></div>
        <strong>{Math.round((occupied / TOTAL_SPOTS) * 100)}<small className="percent">%</small></strong>
        <div className="progress"><span style={{width: `${Math.min((occupied / TOTAL_SPOTS) * 100, 100)}%`}}/></div>
      </article>
    </section>

    <section className="section-card spots-section">
      <div className="section-heading">
        <div><h2>Mapa de vagas</h2><p>Visualize todas as vagas do estacionamento e sua disponibilidade.</p></div>
        <div className="spot-legend"><span><i className="legend-free"/> Disponível</span><span><i className="legend-busy"/> Ocupada</span></div>
      </div>
      <div className="parking-grid">
        {Array.from({ length: TOTAL_SPOTS }, (_, index) => {
          const number = String(index + 1).padStart(2, '0')
          const reservation = reservationBySpot.get(number)
          return <button type="button" key={number} className={`parking-spot ${reservation ? 'is-occupied' : 'is-free'}`} onClick={() => reservation && setSelected(reservation)} title={reservation ? `Vaga ${number} — ${reservation.owner}` : `Vaga ${number} — disponível`}>
            <CircleParking size={19}/><strong>{number}</strong><small>{reservation ? 'Ocupada' : 'Livre'}</small>
          </button>
        })}
      </div>
    </section>

    <section className="section-card">
      <div className="section-heading">
        <div><h2>Reservas cadastradas</h2><p>Consulte e gerencie os veículos vinculados às vagas.</p></div>
        <span className="count-pill">{reservations.length} registros</span>
      </div>
      <div className="table-tools">
        <label className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por placa, proprietário, apartamento ou vaga..."/></label>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>VAGA</th><th>PROPRIETÁRIO</th><th>VEÍCULO</th><th>PLACA</th><th>APARTAMENTO</th><th>STATUS</th><th>AÇÕES</th></tr></thead>
          <tbody>
            {filtered.map(item => <tr key={item.id}>
              <td><span className="spot-number">{item.spot}</span></td>
              <td><b className="owner-name">{item.owner}</b></td>
              <td>{item.model}<small className="cell-sub">{item.color}</small></td>
              <td><span className="plate-tag">{item.plate}</span></td>
              <td>{item.apartment} · Bloco {item.block}</td>
              <td><span className="status"><i/> Ocupada</span></td>
              <td><div className="action-group">
                <button className="table-action" title="Ver detalhes" onClick={() => setSelected(item)}><Eye size={16}/></button>
                <button className="table-action delete-action" title="Remover reserva" onClick={() => handleDelete(item.id)}><Trash2 size={16}/></button>
              </div></td>
            </tr>)}
            {filtered.length === 0 && <tr><td colSpan="7"><div className="empty-state">
              <CarFront size={30}/><b>Nenhuma reserva encontrada</b>
              <span>{search ? 'Tente buscar por outro termo.' : 'Cadastre uma nova reserva para começar.'}</span>
              {!search && <Link to="/cadastro" className="text-link">Cadastrar primeira reserva <ArrowUpRight size={15}/></Link>}
            </div></td></tr>}
          </tbody>
        </table>
      </div>
      <div className="table-footer"><span>Exibindo {filtered.length} de {reservations.length} reservas</span><span>Atualizado automaticamente</span></div>
    </section>

    <div className="availability-note"><CheckCircle2 size={18}/><span><b>{available} vagas disponíveis</b> de um total de {TOTAL_SPOTS} vagas no estacionamento.</span></div>
    <ReservationModal reservation={selected} onClose={() => setSelected(null)} onDelete={handleDelete}/>
  </>
                  }
