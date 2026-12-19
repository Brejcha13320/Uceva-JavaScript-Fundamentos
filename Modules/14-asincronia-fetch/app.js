/* ================================================================
   MÓDULO 14 · ASINCRONÍA Y FETCH
   ================================================================
   Al terminar, podrás:
     - Explicar por qué el código asíncrono no se ejecuta en orden.
     - Esperar una tarea con async / await.
     - Pedir datos en JSON con fetch y manejar errores con try / catch.

   Es la base para trabajar con APIs y con los servicios de Angular.

   Cómo estudiar este módulo: abre index.html con Live Server (fetch
   no funciona abriendo el archivo con doble clic) y la consola (F12).
   Usa los botones de la página.
   ================================================================ */

/* ----------------------------------------------------------------
   1. SÍNCRONO VS. ASÍNCRONO
   setTimeout programa una función para después y el programa SIGUE.
   Por eso "2. Fin" aparece antes que el mensaje del temporizador.
   ---------------------------------------------------------------- */
seccion("1. Síncrono vs. asíncrono");

console.log("1. Inicio");

setTimeout(() => {
    console.log("3. Pasó 1 segundo (setTimeout)");
}, 1000);

console.log("2. Fin");

/* ----------------------------------------------------------------
   2. PROMESAS, ASYNC Y AWAIT
   Una promesa representa un resultado que llegará más tarde.
   - await espera a que la promesa termine y entrega su resultado.
   - await solo se puede usar dentro de una función async.
   Mientras se espera, la página sigue respondiendo.
   ---------------------------------------------------------------- */

// Devuelve una promesa que se cumple después de ms milisegundos.
const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

async function mostrarPasos() {
    seccion("2. async / await");
    console.log("Paso A");
    await esperar(1500); // espera aquí, sin congelar la página
    console.log("Paso B (después de 1,5 s)");
}

setTimeout(mostrarPasos, 1200); // se inicia después del ejemplo 1

/* ----------------------------------------------------------------
   3. FETCH: PEDIR DATOS
   fetch(url) pide un recurso por la red y devuelve una promesa.
     1. await fetch(url)          → la respuesta del servidor
     2. respuesta.ok              → true si todo salió bien (código 200-299)
     3. await respuesta.json()    → convierte el JSON en datos de JS
   Aquí se pide el archivo local productos.json; con una API real
   solo cambia la URL.

   try / catch: si algo falla dentro de try, el programa no se
   detiene; salta a catch con el error.
   ---------------------------------------------------------------- */
const botonCargar = document.querySelector("#btn-cargar");
const botonError = document.querySelector("#btn-error");
const estado = document.querySelector("#estado");
const listaProductos = document.querySelector("#lista-productos");

async function cargarProductos(url) {
    seccion(`3. fetch("${url}")`);
    estado.textContent = "Cargando…";
    estado.setAttribute("aria-busy", "true"); // Pico muestra un indicador de carga
    listaProductos.textContent = "";

    try {
        await esperar(600); // solo para que se vea el "Cargando…"
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error(
                `No se encontró el archivo (código ${respuesta.status})`,
            );
        }

        const productos = await respuesta.json();
        console.log("Datos recibidos:", productos);

        productos.forEach(({ nombre, precio, categoria }) => {
            const item = document.createElement("li");
            item.textContent = `${nombre} (${categoria}): $ ${precio.toLocaleString("es-CO")}`;
            listaProductos.append(item);
        });

        estado.textContent = `Se cargaron ${productos.length} productos.`;
    } catch (error) {
        console.error("Error al cargar:", error.message);
        estado.textContent =
            "No fue posible cargar los productos. Intenta más tarde.";
    } finally {
        estado.removeAttribute("aria-busy"); // se ejecuta siempre, con o sin error
    }
}

botonCargar.addEventListener("click", () => cargarProductos("productos.json"));
botonError.addEventListener("click", () => cargarProductos("no-existe.json"));

/* ----------------------------------------------------------------
   4. LA MISMA IDEA CON .then() (para reconocerla)
   Antes de async/await se encadenaba .then(). La verás en
   documentación y tutoriales. Hace lo mismo que el paso 3.
   ---------------------------------------------------------------- */
// fetch("productos.json")
//     .then((respuesta) => respuesta.json())
//     .then((productos) => console.log(productos))
//     .catch((error) => console.error(error));

/* ================================================================
   ⚠ ERRORES COMUNES
   - Olvidar await: obtienes una Promise { <pending> } en lugar de los
     datos.
   - Usar await fuera de una función async (en archivos normales).
   - Abrir la página con doble clic: fetch falla por seguridad. Usa
     Live Server.
   - No revisar respuesta.ok: fetch NO lanza error con un 404; hay
     que comprobarlo.
   - Usar los datos fuera de la función antes de que lleguen.

   🔎 PARA PROFUNDIZAR
   - MDN · Usando Fetch:
     https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch
   - MDN · async function:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/async_function
   - javascript.info · Async/await: https://es.javascript.info/async-await
   - Practica con una API pública: https://jsonplaceholder.typicode.com
   ================================================================ */
