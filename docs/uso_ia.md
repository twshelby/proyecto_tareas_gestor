# Documentación de Uso de Inteligencia Artificial

**Proyecto:** GestorTask — Tablero Kanban  
**Evaluación:** Proyecto Práctico N°2  
**Fecha:** 21 de abril de 2026

---

## 1. Modelo de IA Utilizado

**Modelo:** Claude Sonnet 4 (Anthropic)  
**Interfaz:** Claude.ai (chat web)  
**Fecha de uso:** 21 de abril de 2026

---

## 2. Prompts Utilizados y Respuestas Obtenidas

### Prompt 1 — Estructura HTML del tablero Kanban

**Prompt enviado:**
> "Necesito crear un tablero Kanban en HTML con tres columnas: Pendientes, En Progreso y Completadas. Cada columna debe tener un contador de tareas y un área donde se insertarán tarjetas dinámicamente con JavaScript. ¿Cómo estructuro el HTML semánticamente?"

**Respuesta de la IA (resumen):**
La IA propuso usar `<section>` como contenedor del tablero, divs con clase `.columna` para cada estado, y un `<div class="tareas-container">` dentro de cada columna para la inserción dinámica. También sugirió usar `data-estado` como atributo para identificar el estado de cada columna desde JavaScript.

**Ajustes manuales realizados:**
- Se agregó el atributo `aria-label` al `<nav>` para accesibilidad.
- Se añadió la sección `<footer>` con información de contacto no contemplada en la respuesta inicial.
- Se incorporó el `id="tablero"` y `id="agregar"` para navegación por ancla desde el menú.

---

### Prompt 2 — Variables CSS y sistema de diseño

**Prompt enviado:**
> "Dame un sistema de variables CSS completo para un gestor de tareas. Necesito colores para los tres estados (pendiente, en progreso, completado), tipografía, espaciado y sombras. Quiero que el diseño se vea profesional pero cálido, no frío."

**Respuesta de la IA (resumen):**
La IA entregó un bloque `:root` con variables de color por estado (`--color-pendiente: #3b82f6`, `--color-progreso: #f59e0b`, `--color-completado: #10b981`), variables de espaciado con escala `xs/sm/md/lg`, y una paleta de fondo cálida en tonos beige-gris.

**Ajustes manuales realizados:**
- Se cambió la fuente sugerida (Inter) por **DM Serif Display + DM Sans** para darle un carácter más editorial.
- Se ajustaron los valores de `--bg-page` y `--bg-col` para lograr mayor contraste entre fondo y tarjetas.
- Se añadieron variables de sombra (`--shadow-card`, `--shadow-hover`) que no estaban en la respuesta original.

---

### Prompt 3 — Lógica JavaScript del Kanban

**Prompt enviado:**
> "Necesito el JavaScript para un tablero Kanban. Las funciones requeridas son: agregar tarea (desde formulario a columna pendiente), cambiar estado con botones en cada tarjeta, eliminar tarea con animación de salida, y actualizar contadores automáticamente. Sin frameworks, solo vanilla JS."

**Respuesta de la IA (resumen):**
La IA propuso un array `tareas[]` como estado global, una función `renderTarjeta()` que crea el HTML de cada tarjeta e inserta listeners, y funciones `cambiarEstado()` y `eliminarTarea()` que modifican el array y re-renderizan el DOM.

**Ajustes manuales realizados:**
- Se agregó la función `escapeHTML()` para prevenir inyección de HTML desde el campo de descripción (seguridad básica no contemplada en la respuesta).
- Se separó `buildTarjetaHTML()` como función pura para mayor claridad.
- Se añadió la lógica de botón "Retroceder" (la IA solo contempló avanzar estado).
- Se implementó `mostrarVaciosSeNecesario()` para mostrar mensajes cuando una columna queda vacía.

---

### Prompt 4 — Media queries responsive

**Prompt enviado:**
> "Necesito los media queries para hacer responsive este tablero Kanban. En desktop son 3 columnas, en tablet 2 columnas (la tercera ocupa todo el ancho), en móvil 1 columna. También el formulario debe pasar a 1 columna en móvil y el menú de navegación debe convertirse en hamburguesa."

**Respuesta de la IA (resumen):**
La IA entregó los tres breakpoints con los cambios de `grid-template-columns` para el tablero y el formulario, y el CSS para ocultar/mostrar el menú con la clase `.open`.

**Ajustes manuales realizados:**
- Se añadió un cuarto breakpoint extra (`max-width: 380px`) para pantallas muy pequeñas con reducción de espaciado.
- Se ajustó la dirección de `.tarjeta-acciones` en móvil a `flex-direction: column` para mejor usabilidad táctil.
- Se corrigió el posicionamiento del menú desplegable (`position: absolute; top: 100%`) que la IA no había especificado.

---

## 3. Reflexión Crítica

### ¿Qué fue útil de la IA?
La IA fue especialmente útil para generar **bloques de código estructurado** rápidamente, como las variables CSS o el esqueleto del HTML semántico. También ayudó a recordar patrones de JavaScript como la manipulación del DOM con `createElement` y `appendChild`, reduciendo el tiempo de búsqueda en documentación.

### ¿Qué no fue suficiente?
La IA tendió a generar código "genérico" que no contemplaba detalles de seguridad (escape de HTML), accesibilidad (atributos ARIA) ni casos borde (columnas vacías, animaciones de eliminación). Estas mejoras requirieron criterio propio y ajustes manuales.

### ¿Cómo se usó responsablemente?
Cada respuesta fue analizada, comprendida y adaptada al contexto específico del proyecto. No se copió código sin entenderlo; en todos los casos se identificaron las limitaciones y se aplicaron correcciones. La IA funcionó como un **asistente de codificación**, no como reemplazante del aprendizaje.

### Conclusión
El uso de IA aceleró el desarrollo pero no reemplazó el pensamiento crítico ni el diseño de la arquitectura del proyecto. Las decisiones de diseño visual (tipografía, paleta de color, estructura del layout) fueron tomadas de forma autónoma. La documentación de estos prompts y ajustes forma parte integral del proceso de aprendizaje requerido por la evaluación.
