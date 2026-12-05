
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, CarFront, CheckCircle2, ClipboardList, Save, ShieldCheck } from 'lucide-react'
import { useParking } from '../context/ParkingContext'

const emptyForm = { plate: '', owner: '', apartment: '', block: '', model: '', color: '', spot: '' }

export default function NewReservation() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const { reservations, saveReservation } = useParking()
  const navigate = useNavigate()
  const usedSpots = reservations.map(item => item.spot)
  const hasAvailableSpot = usedSpots.length < 20

  const update = (event) => {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: name === 'plate' ? value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7) : value }))
    setErrors(current => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    Object.entries(form).forEach(([key, value]) => {
      if (!String(value).trim()) next[key] = 'Preencha este campo.'
    })
    if (form.plate && !/^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/.test(form.plate)) next.plate = 'Informe uma placa válida (ex.: ABC1D23).'
    if (form.plate && reservations.some(item => item.plate === form.plate)) next.plate = 'Esta placa já possui uma reserva cadastrada.'
    if (form.spot && usedSpots.includes(form.spot)) next.spot = 'Esta vaga já está ocupada. Escolha outra.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (event) => {
    event.preventDefault()
    if (!validate()) return
    saveReservation(form)
    setSuccess(true)
  }

  const finish = () => {
    setSuccess(false)
    setForm(emptyForm)
    navigate('/')
  }

  return <>
    <div className="breadcrumb"><Link to="/"><ArrowLeft size={15}/> Visão geral</Link><span>/</span><span>Nova reserva</span></div>
    <div className="page-heading form-heading">
      <div><div className="eyebrow">GESTÃO DE ESTACIONAMENTO</div><h1>Cadastro de reserva</h1><p>Preencha os dados do proprietário e do veículo para reservar uma vaga.</p></div>
      <div className="secure-label"><ShieldCheck size={17}/> Cadastro seguro</div>
    </div>
    <div className="form-layout">
      <section className="section-card form-card">
        <div className="form-section-title"><div className="form-title-icon"><ClipboardList size={19}/></div><div><h2>Informações da reserva</h2><p>Todos os campos são obrigatórios.</p></div></div>
        <form onSubmit={submit} noValidate>
          <div className="form-subtitle"><span>01</span> DADOS DO PROPRIETÁRIO</div>
          <div className="field-grid">
            <div className="field full"><label htmlFor="owner">Nome do proprietário *</label><input id="owner" name="owner" value={form.owner} onChange={update} placeholder="Ex.: Maria da Silva" className={errors.owner ? 'invalid' : ''}/>{errors.owner && <small className="error-text">{errors.owner}</small>}</div>
            <div className="field"><label htmlFor="apartment">Número do apartamento *</label><input id="apartment" name="apartment" value={form.apartment} onChange={update} placeholder="Ex.: 204" className={errors.apartment ? 'invalid' : ''}/>{errors.apartment && <small className="error-text">{errors.apartment}</small>}</div>
            <div className="field"><label htmlFor="block">Bloco do apartamento *</label><input id="block" name="block" value={form.block} onChange={update} placeholder="Ex.: A" className={errors.block ? 'invalid' : ''}/>{errors.block && <small className="error-text">{errors.block}</small>}</div>
          </div>
          <div className="form-subtitle vehicle-subtitle"><span>02</span> DADOS DO VEÍCULO</div>
          {!hasAvailableSpot && <div className="availability-note">Todas as vagas estão ocupadas. Remova uma reserva para liberar uma vaga.</div>}
          <div className="field-grid">
            <div className="field"><label htmlFor="plate">Placa do veículo *</label><input id="plate" name="plate" value={form.plate} onChange={update} placeholder="ABC1D23" maxLength="7" className={errors.plate ? 'invalid' : ''}/>{errors.plate && <small className="error-text">{errors.plate}</small>}</div>
            <div className="field"><label htmlFor="model">Modelo do veículo *</label><input id="model" name="model" value={form.model} onChange={update} placeholder="Ex.: Honda Civic" className={errors.model ? 'invalid' : ''}/>{errors.model && <small className="error-text">{errors.model}</small>}</div>
            <div className="field"><label htmlFor="color">Cor do veículo *</label><input id="color" name="color" value={form.color} onChange={update} placeholder="Ex.: Prata" className={errors.color ? 'invalid' : ''}/>{errors.color && <small className="error-text">{errors.color}</small>}</div>
            <div className="field"><label htmlFor="spot">Número da vaga *</label><select id="spot" name="spot" value={form.spot} onChange={update} className={errors.spot ? 'invalid' : ''}><option value="">Selecione uma vaga</option>{Array.from({length: 20}, (_, i) => String(i + 1).padStart(2, '0')).map(spot => <option key={spot} value={spot} disabled={usedSpots.includes(spot)}>Vaga {spot} {usedSpots.includes(spot) ? '— Ocupada' : '— Disponível'}</option>)}</select>{errors.spot && <small className="error-text">{errors.spot}</small>}</div>
          </div>
          <div className="form-bottom"><span><span className="required-star">*</span> Campos de preenchimento obrigatório</span><div><Link to="/" className="btn btn-light">Cancelar</Link><button type="submit" className="btn btn-primary" disabled={!hasAvailableSpot}><Save size={17}/> Salvar reserva</button></div></div>
        </form>
      </section>
      <aside className="form-aside">
        <div className="aside-illustration"><div className="aside-circle"><CarFront size={42}/></div><span className="aside-dot dot-a"/><span className="aside-dot dot-b"/></div>
        <h3>Uma vaga reservada, tudo organizado.</h3>
        <p>Confira os dados antes de salvar. A reserva ficará disponível na listagem do painel.</p>
        <div className="aside-divider"/>
        <div className="aside-info"><CheckCircle2 size={17}/><span>Os dados serão armazenados neste navegador.</span></div>
        <div className="aside-info"><ShieldCheck size={17}/><span>Vagas já ocupadas não podem ser selecionadas.</span></div>
      </aside>
    </div>
    {success && <div className="modal-backdrop"><section className="success-modal" role="alertdialog" aria-modal="true"><div className="success-icon"><CheckCircle2 size={34}/></div><h2>Reserva cadastrada!</h2><p>O cadastro foi realizado com sucesso. As informações já estão disponíveis na listagem de reservas.</p><button className="btn btn-primary btn-full" onClick={finish}>Ver reservas cadastradas</button></section></div>}
  </>
}
