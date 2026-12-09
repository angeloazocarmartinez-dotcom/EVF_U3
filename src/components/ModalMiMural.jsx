import { useState } from 'react'

const acciones = [
  {
    icono: '＋',
    titulo: 'Crea un muro',
    texto: 'Nombra un espacio privado y comparte su código de invitación.',
  },
  {
    icono: '⌁',
    titulo: 'Únete por código',
    texto: 'Ingresa el código de un muro para acceder a sus publicaciones.',
  },
  {
    icono: '▣',
    titulo: 'Organiza tus espacios',
    texto: 'Filtra, abre, archiva, restaura o abandona tus muros.',
  },
  {
    icono: '💬',
    titulo: 'Participa en el muro',
    texto: 'Publica, comenta, responde y reacciona con tu comunidad.',
  },
  {
    icono: '📚',
    titulo: 'Accede a materiales',
    texto: 'Consulta o comparte temas, archivos y enlaces de estudio.',
  },
  {
    icono: '👥',
    titulo: 'Administra miembros',
    texto: 'Como dueño puedes verlos, copiar el código y quitar miembros.',
  },
]

const emojisFondo = [
  { emoji: '🧱', clase: 'top-[7%] left-[4%] text-3xl', duracion: '7s', retraso: '0s' },
  { emoji: '📌', clase: 'top-[12%] right-[5%] text-2xl', duracion: '5.5s', retraso: '1s' },
  { emoji: '🧩', clase: 'bottom-[10%] left-[5%] text-3xl', duracion: '8s', retraso: '0.5s' },
  { emoji: '🎨', clase: 'right-[4%] bottom-[12%] text-2xl', duracion: '6.5s', retraso: '1.5s' },
  { emoji: '📚', clase: 'top-[43%] left-[1.5%] hidden text-2xl sm:block', duracion: '9s', retraso: '2s' },
  { emoji: '✏️', clase: 'top-[48%] right-[1.5%] hidden text-2xl sm:block', duracion: '7.5s', retraso: '0.8s' },
]

function ModalMiMural({ usuario }) {
  const [visible, setVisible] = useState(() => {
    if (!usuario?.id) return false
    const clave = `bienvenida-mi-mural-vista:${usuario.id}`
    return !localStorage.getItem(clave)
  })

  function cerrar() {
    if (usuario?.id) {
      localStorage.setItem(
        `bienvenida-mi-mural-vista:${usuario.id}`,
        'true',
      )
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[71] flex items-end justify-center bg-neutral-950/45 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={cerrar}
      role="presentation"
    >
      <div
        className="relative max-h-[92svh] w-full max-w-2xl overflow-hidden rounded-t-3xl border border-white/70 bg-white/95 shadow-[0_24px_80px_rgba(24,24,24,0.28)] sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-mi-mural"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-t-3xl select-none sm:rounded-3xl"
        >
          {emojisFondo.map((item) => (
            <span
              key={`${item.emoji}-${item.clase}`}
              className={`animate-flotar absolute opacity-35 drop-shadow-sm ${item.clase}`}
              style={{
                animationDuration: item.duracion,
                animationDelay: item.retraso,
              }}
            >
              {item.emoji}
            </span>
          ))}
        </div>

        <div className="relative z-10 max-h-[92svh] overflow-y-auto p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 sm:pb-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden rounded-t-3xl bg-gradient-to-br from-cft-durazno/35 via-orange-50 to-white sm:rounded-t-3xl"
        >
          <span className="absolute -top-5 right-8 rotate-12 text-6xl opacity-[0.14]">
            🧱
          </span>
          <span className="absolute -bottom-4 left-28 -rotate-12 text-5xl opacity-[0.12]">
            📌
          </span>
        </div>

        <button
          type="button"
          onClick={cerrar}
          aria-label="Cerrar guía"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-500 shadow-sm transition-colors hover:bg-neutral-100 hover:text-cft-carbon"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="relative">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-cft-durazno/60 to-white text-3xl shadow-sm ring-1 ring-cft-durazno/40">
            🧱
          </div>
          <p className="mt-5 text-sm font-semibold tracking-wide text-cft-naranja uppercase">
            Guía rápida
          </p>
          <h2
            id="titulo-mi-mural"
            className="mt-1 text-2xl font-bold tracking-tight text-cft-carbon"
          >
            Todo lo que puedes hacer en Mi Mural
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            Crea espacios privados de estudio, colabora con tu sección y reúne
            publicaciones y materiales en un solo lugar.
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {acciones.map((accion) => (
            <div
              key={accion.titulo}
              className="group flex gap-3 rounded-2xl border border-neutral-200/80 bg-white/80 p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cft-durazno hover:shadow-md"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cft-durazno/45 to-orange-50 text-base font-bold text-cft-naranja ring-1 ring-cft-durazno/40 transition-transform group-hover:rotate-3"
                aria-hidden="true"
              >
                {accion.icono}
              </span>
              <div>
                <h3 className="text-sm font-bold text-cft-carbon">
                  {accion.titulo}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                  {accion.texto}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={cerrar}
          autoFocus
          className="mt-6 w-full rounded-full bg-cft-naranja px-5 py-3 text-sm font-semibold text-white shadow-md shadow-cft-naranja/20 transition-colors hover:bg-cft-coral"
        >
          Entendido
        </button>
      </div>
      </div>
    </div>
  )
}

export default ModalMiMural
