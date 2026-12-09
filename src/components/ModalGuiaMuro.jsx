import { useState } from 'react'

const accionesBase = [
  {
    icono: '💬',
    titulo: 'Publica y conversa',
    texto: 'Comparte publicaciones, comenta y reacciona a los aportes.',
  },
  {
    icono: '📚',
    titulo: 'Consulta materiales',
    texto: 'Explora temas y abre notas, archivos y enlaces del muro.',
  },
  {
    icono: '🔗',
    titulo: 'Invita a tu grupo',
    texto: 'Copia el código de invitación y revisa quiénes son miembros.',
  },
]

const accionesDueno = [
  {
    icono: '🗂️',
    titulo: 'Organiza los temas',
    texto: 'Crea, edita y elimina temas y sus materiales.',
  },
  {
    icono: '👥',
    titulo: 'Gestiona la colaboración',
    texto: 'Activa la edición para miembros por 15 minutos y administra integrantes.',
  },
  {
    icono: '🙈',
    titulo: 'Controla la visibilidad',
    texto: 'Oculta el muro y vuelve a mostrarlo cuando lo necesites.',
  },
]

const accionMiembro = {
  icono: '✍️',
  titulo: 'Aporta recursos',
  texto: 'Cuando el dueño active la gestión, agrega archivos, enlaces o notas y edita tus propios aportes.',
}

const emojisFondo = [
  { emoji: '📚', clase: 'top-[8%] left-[5%] text-3xl', duracion: '7s', retraso: '0s' },
  { emoji: '🧱', clase: 'top-[12%] right-[6%] text-2xl', duracion: '5.5s', retraso: '1s' },
  { emoji: '💬', clase: 'bottom-[12%] left-[5%] text-3xl', duracion: '8s', retraso: '0.5s' },
  { emoji: '📝', clase: 'right-[5%] bottom-[14%] text-2xl', duracion: '6.5s', retraso: '1.5s' },
  { emoji: '🎓', clase: 'top-[45%] left-[2%] hidden text-2xl sm:block', duracion: '9s', retraso: '2s' },
  { emoji: '✏️', clase: 'top-[48%] right-[2%] hidden text-2xl sm:block', duracion: '7.5s', retraso: '0.8s' },
]

function ModalGuiaMuro({ muro, usuarioId, esDueno }) {
  const clave = `guia-muro-vista:${usuarioId}:${muro.id}`
  const [visible, setVisible] = useState(
    () => !!usuarioId && !localStorage.getItem(clave),
  )

  function cerrar() {
    localStorage.setItem(clave, 'true')
    setVisible(false)
  }

  if (!visible) return null

  const acciones = [
    ...accionesBase,
    ...(esDueno ? accionesDueno : [accionMiembro]),
    {
      icono: '↩️',
      titulo: esDueno ? 'Vuelve a tus muros' : 'Sal del muro si lo necesitas',
      texto: esDueno
        ? 'Regresa a Mi Mural para archivar o administrar tus espacios.'
        : 'Puedes abandonar este espacio desde el botón “Salir del muro”.',
    },
  ]

  return (
    <div
      className="fixed inset-0 z-[72] flex items-end justify-center bg-neutral-950/45 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="presentation"
    >
      <div
        className="relative max-h-[92svh] w-full max-w-2xl overflow-hidden rounded-t-3xl border border-white/70 bg-white/95 shadow-[0_24px_80px_rgba(24,24,24,0.28)] sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-guia-muro"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-t-3xl select-none sm:rounded-3xl"
        >
          {emojisFondo.map((item) => (
            <span
              key={`${item.emoji}-${item.clase}`}
              className={`animate-flotar absolute opacity-30 drop-shadow-sm ${item.clase}`}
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
            className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden bg-gradient-to-br from-cft-durazno/35 via-orange-50 to-white"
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
            aria-label="Cerrar guía del muro"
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
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>
          </button>

          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-cft-durazno/60 to-white text-3xl shadow-sm ring-1 ring-cft-durazno/40">
              🏫
            </div>
            <p className="mt-5 text-sm font-semibold tracking-wide text-cft-naranja uppercase">
              Guía del muro privado
            </p>
            <h2
              id="titulo-guia-muro"
              className="mt-1 text-2xl font-bold tracking-tight text-cft-carbon"
            >
              ¿Qué puedes hacer aquí?
            </h2>
            <p className="mt-2 truncate text-sm font-medium text-neutral-500">
              {muro.name}
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {acciones.map((accion) => (
              <div
                key={accion.titulo}
                className="group flex gap-3 rounded-2xl border border-neutral-200/80 bg-white/90 p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cft-durazno hover:shadow-md"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cft-durazno/45 to-orange-50 text-base ring-1 ring-cft-durazno/40 transition-transform group-hover:rotate-3"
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
            ¡Vamos al muro!
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalGuiaMuro
