import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import "../styles/NewExpenseModal.css";

const CATEGORIAS = ["Alimentación", "Transporte", "Servicios", "Salud", "Ocio"];

export default function NewExpenseModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState("");
  const [categoria, setCategoria] = useState("Alimentación");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const dialogNode = dialogRef.current;
    if (!dialogNode) return;

    if (isOpen && !dialogNode.open) {
      dialogNode.showModal();
    } else if (!isOpen && dialogNode.open) {
      dialogNode.close();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setFeedback("");
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nuevoGasto = {
      descripcion: descripcion.trim(),
      monto: Number(monto),
      categoria,
    };

    console.log("Nuevo gasto registrado (simulación US #5):", nuevoGasto);
    setFeedback(`✅ Gasto "${nuevoGasto.descripcion}" registrado`);

    setTimeout(() => {
      setDescripcion("");
      setMonto("");
      setCategoria("Alimentación");
      setFeedback("");
      onClose();
    }, 900);
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      handleClose();
    }
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={handleBackdropClick}
      className="bottom-sheet-dialog"
      aria-labelledby="modal-gasto-titulo"
    >
      <div className="dialog-handle" aria-hidden="true" />

      <div className="dialog-header">
        <h2 id="modal-gasto-titulo">Registrar Nuevo Gasto</h2>
      </div>

      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-group">
          <label htmlFor="gasto-nombre">Nombre del gasto</label>
          <input
            id="gasto-nombre"
            type="text"
            placeholder="Ej. Supermercado"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="gasto-monto">Monto ($)</label>
          <input
            id="gasto-monto"
            type="text"
            inputMode="decimal"
            pattern="[0-9]+([.,][0-9]+)?"
            placeholder="Ej. 25000"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <span className="form-group-label" id="categoria-label">
            Categoría
          </span>
          <div
            className="category-chips"
            role="group"
            aria-labelledby="categoria-label"
          >
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip-btn ${categoria === cat ? "selected" : ""}`}
                aria-pressed={categoria === cat}
                onClick={() => setCategoria(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {feedback && (
          <p className="form-feedback" role="status">
            {feedback}
          </p>
        )}

        <div className="dialog-actions">
          <button type="submit" className="btn-primary">
            Guardar
          </button>
          <button type="button" className="btn-secondary" onClick={handleClose}>
            Cancelar
          </button>
        </div>
      </form>
    </dialog>,
    document.body,
  );
}
