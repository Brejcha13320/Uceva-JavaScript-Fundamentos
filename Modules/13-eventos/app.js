/* ================================================================
   MÓDULO 13 · EVENTOS
   ================================================================
   Al terminar, podrás:
     - Reaccionar a clics, a lo que escribe el usuario y a cambios.
     - Usar el objeto evento (e.target, e.preventDefault()).
     - Procesar y validar un formulario sin recargar la página.

   Patrón de todo el módulo:
       elemento.addEventListener("evento", () => { … });
   1. Seleccionas el elemento.  2. Indicas qué evento escuchar.
   3. Escribes la función que se ejecuta cuando ocurre.

   Cómo estudiar este módulo: abre index.html con Live Server, usa
   cada ejemplo de la página y mira la consola (F12).
   ================================================================ */

/* ----------------------------------------------------------------
   1. CLICK: UN CONTADOR DE "ME GUSTA"
   La variable likes guarda el estado; el evento lo cambia y luego se
   actualiza la página. Es la idea básica de cualquier interfaz.
   ---------------------------------------------------------------- */
const botonLike = document.querySelector("#btn-like");
const contador = document.querySelector("#contador");
let likes = 0;

botonLike.addEventListener("click", () => {
    likes++;
    contador.textContent = likes;
    console.log(`Clic en Me gusta → ${likes}`);
});

/* ----------------------------------------------------------------
   2. INPUT: REACCIONAR MIENTRAS SE ESCRIBE
   El evento input ocurre con cada tecla. value tiene lo escrito
   (¡siempre como texto!). e es el objeto evento: e.target es el
   elemento que lo disparó.
   ---------------------------------------------------------------- */
const campoNombre = document.querySelector("#nombre");
const vistaPrevia = document.querySelector("#vista-previa");

campoNombre.addEventListener("input", (e) => {
    const nombre = e.target.value.trim();
    vistaPrevia.textContent =
        nombre === ""
            ? "Escribe tu nombre…"
            : `Hola, ${nombre} (${nombre.length} letras)`;
});

/* ----------------------------------------------------------------
   3. TOGGLE: ENCENDER Y APAGAR UNA CLASE
   classList.toggle pone la clase si no está y la quita si está.
   Devuelve true si la dejó puesta.
   ---------------------------------------------------------------- */
const botonTema = document.querySelector("#btn-tema");
const tarjeta = document.querySelector("#tarjeta");

botonTema.addEventListener("click", () => {
    const oscuro = tarjeta.classList.toggle("tema-oscuro");
    botonTema.textContent = oscuro ? "Modo claro" : "Modo oscuro";
    console.log("Tema oscuro:", oscuro);
});

/* ----------------------------------------------------------------
   4. CHANGE: CUANDO CAMBIA UNA SELECCIÓN
   Ocurre en <select>, casillas y radios cuando el usuario cambia la
   opción. Muy usado para filtros.
   ---------------------------------------------------------------- */
const selectCategoria = document.querySelector("#categoria");
const mensajeCategoria = document.querySelector("#mensaje-categoria");

selectCategoria.addEventListener("change", () => {
    mensajeCategoria.textContent = `Mostrando la categoría: ${selectCategoria.value}`;
    console.log("Categoría:", selectCategoria.value);
});

/* ----------------------------------------------------------------
   5. SUBMIT: PROCESAR UN FORMULARIO
   Se escucha el evento submit en el <form> (no el clic del botón):
   así también funciona al presionar Enter.
   e.preventDefault() evita que el navegador recargue la página.
   Antes de agregar, se valida el dato y se muestra el error si hay.
   ---------------------------------------------------------------- */
const formulario = document.querySelector("#form-tareas");
const campoTarea = document.querySelector("#tarea");
const errorTarea = document.querySelector("#error-tarea");
const listaTareas = document.querySelector("#lista-tareas");
const totalTareas = document.querySelector("#total-tareas");

let tareas = ["Repasar el módulo 12"];

// Dibuja la lista completa a partir del array tareas.
function mostrarTareas() {
    listaTareas.textContent = "";
    tareas.forEach((tarea, indice) => {
        const item = document.createElement("li");
        item.textContent = `${tarea} `;

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("secondary", "outline");
        botonEliminar.addEventListener("click", () => {
            // _ es la tarea (no se usa); i es su posición. Queda un array nuevo sin esa tarea.
            tareas = tareas.filter((_, i) => i !== indice);
            mostrarTareas();
        });

        item.append(botonEliminar);
        listaTareas.append(item);
    });
    totalTareas.textContent = `Tareas pendientes: ${tareas.length}`;
}

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const tarea = campoTarea.value.trim();

    if (tarea.length < 3) {
        errorTarea.textContent = "La tarea debe tener al menos 3 caracteres.";
        campoTarea.setAttribute("aria-invalid", "true"); // Pico la marca en rojo
        return; // no sigue
    }

    errorTarea.textContent = "";
    campoTarea.removeAttribute("aria-invalid");
    tareas.push(tarea);
    mostrarTareas();
    formulario.reset(); // limpia el formulario
    campoTarea.focus();
    console.log("Tarea agregada:", tarea);
});

mostrarTareas(); // dibuja la lista inicial al cargar la página

/* ================================================================
   ⚠ ERRORES COMUNES
   - Escribir "onclick" en addEventListener: el evento se llama
     "click", sin "on".
   - Pasar la función con paréntesis: addEventListener("click",
     sumar()) la ejecuta de inmediato. Pasa sumar o una flecha.
   - Olvidar e.preventDefault() en submit: la página se recarga y
     todo se pierde.
   - Leer value fuera del evento: tendrás el valor que había al
     cargar la página (vacío). Léelo dentro de la función.
   - Usar value como número sin convertirlo: Number(campo.value).

   🔎 PARA PROFUNDIZAR
   - MDN · Introducción a los eventos:
     https://developer.mozilla.org/es/docs/Learn/JavaScript/Building_blocks/Events
   - javascript.info · Introducción a los eventos: https://es.javascript.info/introduction-browser-events
   - Investiga: los eventos keydown y mouseover, la delegación de
     eventos y localStorage para guardar datos en el navegador.
   ================================================================ */
