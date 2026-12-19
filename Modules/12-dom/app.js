/* ================================================================
   MÓDULO 12 · EL DOM: SELECCIONAR Y MODIFICAR ELEMENTOS
   ================================================================
   Al terminar, podrás:
     - Seleccionar elementos con querySelector y querySelectorAll.
     - Cambiar su texto, sus clases, sus estilos y sus atributos.
     - Crear elementos nuevos y mostrar en la página los datos de un
       array.

   Cómo estudiar este módulo: abre index.html con Live Server y ponlo
   al lado de este archivo. Todo lo que ves en la zona punteada YA fue
   modificado por este código. Para ver el HTML original, comenta un
   bloque (Ctrl + /), guarda y compara.
   ================================================================ */

/* ----------------------------------------------------------------
   1. SELECCIONAR
   document representa la página. querySelector usa los MISMOS
   selectores de CSS y devuelve el primer elemento que coincide
   (o null si no encuentra ninguno).
   querySelectorAll devuelve TODOS los que coinciden (NodeList).
   ---------------------------------------------------------------- */
seccion("1. Seleccionar");

const titulo = document.querySelector("#titulo");
const mensajes = document.querySelectorAll(".mensaje");
const noExiste = document.querySelector("#no-existe");

console.log("titulo:", titulo);
console.log("mensajes:", mensajes);
console.log("noExiste:", noExiste); // null: revisa el selector

/* ----------------------------------------------------------------
   2. CAMBIAR EL TEXTO
   textContent cambia el texto de un elemento. Es la opción segura
   para mostrar datos.
   ---------------------------------------------------------------- */
seccion("2. Cambiar el texto");

console.log("Texto original:", titulo.textContent);
titulo.textContent = "¡Este título lo cambió JavaScript!";

// querySelectorAll se puede recorrer con forEach:
mensajes.forEach((mensaje, indice) => {
    mensaje.textContent = `Párrafo ${indice + 1} modificado desde app.js`;
});

/* ----------------------------------------------------------------
   3. CAMBIAR CLASES (forma recomendada)
   classList.add / remove / toggle / contains.
   El aspecto queda definido en el CSS y JavaScript solo pone o
   quita clases. La clase .destacado está en utils/styles.css.
   ---------------------------------------------------------------- */
seccion("3. Cambiar clases");

mensajes[0].classList.add("destacado");
console.log(
    "¿El primer párrafo está destacado?",
    mensajes[0].classList.contains("destacado"),
);

/* ----------------------------------------------------------------
   4. CAMBIAR ESTILOS Y ATRIBUTOS
   style cambia un estilo puntual (las propiedades se escriben en
   camelCase: font-size → fontSize). Úsalo con moderación.
   setAttribute cambia cualquier atributo; algunos se pueden cambiar
   directo: enlace.href, imagen.src, campo.value…
   ---------------------------------------------------------------- */
seccion("4. Estilos y atributos");

titulo.style.color = "#6000af";

const enlace = document.querySelector("#enlace");
enlace.href =
    "https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model";
enlace.textContent = "Documentación del DOM en MDN";
enlace.setAttribute("target", "_blank");
console.log("href del enlace:", enlace.getAttribute("href"));

/* ----------------------------------------------------------------
   5. CREAR Y AGREGAR ELEMENTOS
   createElement crea un elemento en memoria; append lo agrega dentro
   de otro para que aparezca en la página. remove lo elimina.
   ---------------------------------------------------------------- */
seccion("5. Crear, agregar y eliminar");

const nota = document.createElement("p");
nota.textContent = "Este párrafo no está en el HTML: lo creó JavaScript.";
nota.classList.add("destacado");
document.querySelector("#demo").append(nota);

document.querySelector("#temporal").remove();
console.log("Se agregó un párrafo y se eliminó #temporal");

/* ----------------------------------------------------------------
   6. MOSTRAR UN ARRAY EN LA PÁGINA
   El patrón que más usarás: recorrer los datos y crear un elemento
   por cada uno. Primero se vacía el contenedor para no duplicar.
   ---------------------------------------------------------------- */
seccion("6. Mostrar un array en la página");

const productos = [
    { nombre: "Café", precio: 8000 },
    { nombre: "Arepa", precio: 5000 },
    { nombre: "Jugo de mora", precio: 6000 },
];

const lista = document.querySelector("#lista-productos");
lista.textContent = ""; // vaciar antes de dibujar

productos.forEach((producto) => {
    const item = document.createElement("li");
    item.textContent = `${producto.nombre}: $ ${producto.precio.toLocaleString("es-CO")}`;
    lista.append(item);
});

console.log(`Se mostraron ${productos.length} productos`);

// Otra forma: innerHTML con un template literal. Es cómoda para HTML
// fijo, pero NUNCA la uses con texto escrito por el usuario: podría
// inyectar código en tu página. Para datos, prefiere textContent.
document.querySelector("#resumen").innerHTML =
    `Total de productos: <strong>${productos.length}</strong>`;

/* ================================================================
   ⚠ ERRORES COMUNES
   - ✖ Cannot read properties of null: el selector no encontró nada
     (¿olvidaste el # o el .?) o el script se ejecutó antes que el
     HTML (falta defer).
   - Usar querySelectorAll y tratar el resultado como un solo
     elemento: mensajes.textContent no funciona; recórrelos.
   - Crear un elemento y olvidar el append: existe, pero no se ve.
   - Escribir la clase con punto en classList: classList.add("activo"),
     no classList.add(".activo").

   🔎 PARA PROFUNDIZAR
   - MDN · Introducción al DOM:
     https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model/Introduction
   - javascript.info · Modificando el documento: https://es.javascript.info/modifying-document
   - Investiga: dataset (atributos data-*), closest() y
     insertAdjacentHTML().
   ================================================================ */
