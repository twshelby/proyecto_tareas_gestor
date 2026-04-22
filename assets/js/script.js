/* ============================================================
   script.js — GestorTask Kanban
   Funcionalidades:
     - Agregar tarea desde formulario → columna Pendientes
     - Cambiar estado: Pendiente → Progreso → Completado
     - Retroceder estado
     - Eliminar tarea
     - Contadores automáticos por columna
     - Validación de campos requeridos
     - Menú hamburguesa responsive
   ============================================================ */

'use strict';

/* ---------- Estado global ---------- */
let tareas = [];
let idContador = 0;

/* ---------- Referencias DOM ---------- */
const form         = document.getElementById('form-tarea');
const inpDesc      = document.getElementById('descripcion');
const inpPrioridad = document.getElementById('prioridad');
const inpFecha     = document.getElementById('fecha');

const tcPendiente  = document.getElementById('tc-pendiente');
const tcProgreso   = document.getElementById('tc-progreso');
const tcCompletado = document.getElementById('tc-completado');

const cntPendiente  = document.getElementById('cnt-pendiente');
const cntProgreso   = document.getElementById('cnt-progreso');
const cntCompletado = document.getElementById('cnt-completado');

/* ============================================================
   VALIDACIÓN DEL FORMULARIO
   ============================================================ */
function validarCampo(input, grupoId, errId) {
  const grupo = input.closest('.form-group') || document.getElementById(grupoId);
  const valor = input.value.trim();
  if (!valor) {
    grupo.classList.add('invalid');
    return false;
  }
  grupo.classList.remove('invalid');
  return true;
}

function validarFormulario() {
  const okDesc   = validarCampo(inpDesc,      'form-group-desc',      'err-descripcion');
  const okPrio   = validarCampo(inpPrioridad, 'form-group-prio',      'err-prioridad');
  const okFecha  = validarCampo(inpFecha,     'form-group-fecha',     'err-fecha');
  return okDesc && okPrio && okFecha;
}

/* Quitar error al escribir */
[inpDesc, inpPrioridad, inpFecha].forEach(el => {
  el.addEventListener('input', () => {
    el.closest('.form-group')?.classList.remove('invalid');
  });
});

/* ============================================================
   AGREGAR TAREA
   ============================================================ */
form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!validarFormulario()) return;

  const tarea = {
    id:        ++idContador,
    desc:      inpDesc.value.trim(),
    prioridad: inpPrioridad.value,
    fecha:     inpFecha.value,
    estado:    'pendiente'  // pendiente | progreso | completado
  };

  tareas.push(tarea);
  renderTarjeta(tarea);
  actualizarContadores();

  form.reset();
  // Quitar clases de error al resetear
  document.querySelectorAll('.form-group.invalid').forEach(g => g.classList.remove('invalid'));

  // Scroll suave al tablero
  document.getElementById('tablero').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ============================================================
   RENDER DE TARJETA
   ============================================================ */
function renderTarjeta(tarea) {
  // Contenedor según estado
  const contenedor = getContenedor(tarea.estado);

  // Quitar mensaje vacío si existe
  const empty = contenedor.querySelector('.empty-msg');
  if (empty) empty.remove();

  // Crear elemento
  const div = document.createElement('div');
  div.classList.add('tarjeta');
  div.dataset.id = tarea.id;
  div.innerHTML = buildTarjetaHTML(tarea);

  // Agregar listeners a los botones
  div.querySelector('.btn-eliminar')?.addEventListener('click', () => eliminarTarea(tarea.id));

  const btnAvanzar = div.querySelector('.btn-avanzar');
  if (btnAvanzar) btnAvanzar.addEventListener('click', () => cambiarEstado(tarea.id, 'avanzar'));

  const btnRetroceder = div.querySelector('.btn-retroceder');
  if (btnRetroceder) btnRetroceder.addEventListener('click', () => cambiarEstado(tarea.id, 'retroceder'));

  contenedor.appendChild(div);
}

function buildTarjetaHTML(tarea) {
  const labelAvanzar = tarea.estado === 'pendiente' ? '▶ En Progreso'
                     : tarea.estado === 'progreso'  ? '✔ Completar'
                     : null;
  const clsAvanzar   = tarea.estado === 'pendiente' ? 'btn-accion btn-progreso'
                     : 'btn-accion btn-completar';

  const fechaFmt = tarea.fecha
    ? new Date(tarea.fecha + 'T00:00:00').toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' })
    : '';

  return `
    <p class="tarjeta-desc">${escapeHTML(tarea.desc)}</p>
    <div class="tarjeta-meta">
      <span class="badge badge-${tarea.prioridad}">${capitalize(tarea.prioridad)}</span>
      ${fechaFmt ? `<span class="tarjeta-fecha">📅 ${fechaFmt}</span>` : ''}
    </div>
    <div class="tarjeta-acciones">
      ${labelAvanzar ? `<button class="btn-accion btn-avanzar ${clsAvanzar}">${labelAvanzar}</button>` : ''}
      ${tarea.estado !== 'pendiente' ? `<button class="btn-accion btn-retroceder">◀ Retroceder</button>` : ''}
      <button class="btn-accion btn-eliminar">✕ Eliminar</button>
    </div>
  `;
}

/* ============================================================
   CAMBIAR ESTADO
   ============================================================ */
function cambiarEstado(id, direccion) {
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) return;

  const estados = ['pendiente', 'progreso', 'completado'];
  const idx     = estados.indexOf(tarea.estado);

  if (direccion === 'avanzar'    && idx < estados.length - 1) tarea.estado = estados[idx + 1];
  if (direccion === 'retroceder' && idx > 0)                  tarea.estado = estados[idx - 1];

  // Re-render: quitar del DOM y volver a insertar
  const tarjetaEl = document.querySelector(`.tarjeta[data-id="${id}"]`);
  if (tarjetaEl) tarjetaEl.remove();

  renderTarjeta(tarea);
  actualizarContadores();
  mostrarVaciosSeNecesario();
}

/* ============================================================
   ELIMINAR TAREA
   ============================================================ */
function eliminarTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  const tarjetaEl = document.querySelector(`.tarjeta[data-id="${id}"]`);
  if (tarjetaEl) {
    tarjetaEl.style.transition = 'opacity .2s, transform .2s';
    tarjetaEl.style.opacity    = '0';
    tarjetaEl.style.transform  = 'scale(.95)';
    setTimeout(() => {
      tarjetaEl.remove();
      actualizarContadores();
      mostrarVaciosSeNecesario();
    }, 200);
  }
}

/* ============================================================
   CONTADORES
   ============================================================ */
function actualizarContadores() {
  cntPendiente.textContent  = tareas.filter(t => t.estado === 'pendiente').length;
  cntProgreso.textContent   = tareas.filter(t => t.estado === 'progreso').length;
  cntCompletado.textContent = tareas.filter(t => t.estado === 'completado').length;
}

/* ============================================================
   MENSAJES DE COLUMNA VACÍA
   ============================================================ */
function mostrarVaciosSeNecesario() {
  [tcPendiente, tcProgreso, tcCompletado].forEach(tc => {
    const hayTarjetas = tc.querySelectorAll('.tarjeta').length > 0;
    const yaHayMsg    = tc.querySelector('.empty-msg');
    if (!hayTarjetas && !yaHayMsg) {
      const p = document.createElement('p');
      p.classList.add('empty-msg');
      p.textContent = 'Sin tareas aquí.';
      tc.appendChild(p);
    }
  });
}

/* ============================================================
   HELPERS
   ============================================================ */
function getContenedor(estado) {
  if (estado === 'pendiente')  return tcPendiente;
  if (estado === 'progreso')   return tcProgreso;
  if (estado === 'completado') return tcCompletado;
}

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* ============================================================
   MENÚ HAMBURGUESA (responsive)
   ============================================================ */
const menuToggle = document.querySelector('.menu-toggle');
const nav        = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const abierto = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', abierto);
});

// Cerrar menú al hacer click fuera
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }
});

/* ============================================================
   INIT: mostrar mensajes vacíos al cargar
   ============================================================ */
(function init() {
  mostrarVaciosSeNecesario();
  actualizarContadores();
})();
