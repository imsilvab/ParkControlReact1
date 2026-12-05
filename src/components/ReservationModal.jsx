import { X, CarFront, Trash2 } from 'lucide-react'

export default function ReservationModal({ reservation, onClose, onDelete }) {
  if (!reservation) return null

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={e => e.stopPropagation()}
      >
        <div className="modal-head">
          <div className="modal-symbol"><CarFront size={22} /></div>
          <button className="icon-button" onClick={onClose} aria-label="Fechar">
            <X size={19} />
          </button>
        </div>

        <h2 id="modal-title">Detalhes da reserva</h2>
        <p className="muted">Confira as informações cadastradas para esta vaga.</p>

        <div className="detail-spot">
          <span>VAGA</span>
          <strong>{reservation.spot}</strong>
          <small>Reservada</small>
        </div>

        <div className="detail-grid">
          <div><small>Proprietário</small><b>{reservation.owner}</b></div>
          <div><small>Placa</small><b>{reservation.plate}</b></div>
          <div><small>Apartamento</small><b>{reservation.apartment}</b></div>
          <div><small>Bloco</small><b>{reservation.block}</b></div>
          <div><small>Modelo</small><b>{reservation.model}</b></div>
          <div><small>Cor</small><b>{reservation.color}</b></div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-danger-outline" onClick={() => onDelete(reservation.id)}>
            <Trash2 size={16} /> Remover reserva
          </button>
          <button className="btn btn-primary" onClick={onClose}>Concluir</button>
        </div>
      </section>
    </div>
  )
}
