/* ================================================================
   MÓDULO 9 · MÉTODOS DE ARRAYS
   ================================================================
   Al terminar, podrás:
     - Recorrer con forEach y transformar con map.
     - Filtrar con filter y buscar con find y some.
     - Acumular con reduce y encadenar métodos.

   Estos métodos son la herramienta diaria para trabajar con listas de
   datos, en JavaScript y en Angular. Todos reciben un callback (una
   función, módulo 6) que se ejecuta una vez por cada elemento.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola (F12). Cambia las condiciones y observa los nuevos arrays.
   ================================================================ */

const estudiantes = [
    { id: 1, nombre: "Ana", edad: 20, nota: 4.8 },
    { id: 2, nombre: "Juan", edad: 17, nota: 3.9 },
    { id: 3, nombre: "Carlos", edad: 22, nota: 4.5 },
    { id: 4, nombre: "Laura", edad: 19, nota: 2.8 },
    { id: 5, nombre: "Pedro", edad: 25, nota: 2.4 },
];

/* ----------------------------------------------------------------
   1. FOREACH: HACER ALGO CON CADA ELEMENTO
   No devuelve nada. Se usa para mostrar, imprimir o crear elementos.
   ---------------------------------------------------------------- */
seccion("1. forEach");

estudiantes.forEach((estudiante) => {
    console.log(`${estudiante.nombre} tiene ${estudiante.nota}`);
});

/* ----------------------------------------------------------------
   2. MAP: TRANSFORMAR CADA ELEMENTO
   Devuelve un array NUEVO del mismo tamaño, con lo que retorne el
   callback. El original no cambia.
   ---------------------------------------------------------------- */
seccion("2. map");

const nombres = estudiantes.map((estudiante) => estudiante.nombre);
console.log("Nombres:", nombres);

const conEstado = estudiantes.map(
    (e) => `${e.nombre}: ${e.nota >= 3 ? "Aprobó" : "Reprobó"}`,
);
console.log(conEstado);

/* ----------------------------------------------------------------
   3. FILTER: QUEDARSE CON ALGUNOS
   Devuelve un array NUEVO solo con los elementos para los que el
   callback retorna true. Puede quedar vacío.
   ---------------------------------------------------------------- */
seccion("3. filter");

const aprobados = estudiantes.filter((e) => e.nota >= 3);
console.log(
    "Aprobados:",
    aprobados.map((e) => e.nombre),
);

const menores = estudiantes.filter((e) => e.edad < 18);
console.log(
    "Menores de edad:",
    menores.map((e) => e.nombre),
);

// Búsqueda por texto, como en un buscador:
const busqueda = "LA";
const coincidencias = estudiantes.filter((e) =>
    e.nombre.toLowerCase().includes(busqueda.toLowerCase()),
);
console.log(
    `Nombres que contienen "${busqueda}":`,
    coincidencias.map((e) => e.nombre),
);

/* ----------------------------------------------------------------
   4. FIND Y SOME: BUSCAR
   find devuelve el PRIMER elemento que cumpla (o undefined).
   some responde si AL MENOS UNO cumple (true/false).
   ---------------------------------------------------------------- */
seccion("4. find y some");

const carlos = estudiantes.find((e) => e.id === 3);
console.log("find id 3:", carlos);

const noExiste = estudiantes.find((e) => e.id === 99);
console.log("find id 99:", noExiste);

console.log(
    "¿Alguien sacó 5?",
    estudiantes.some((e) => e.nota === 5),
);
console.log(
    "¿Alguien reprobó?",
    estudiantes.some((e) => e.nota < 3),
);

/* ----------------------------------------------------------------
   5. REDUCE: ACUMULAR EN UN SOLO VALOR
   reduce((acumulado, elemento) => nuevoAcumulado, valorInicial)
   El valor que retorna el callback pasa a ser el acumulado de la
   siguiente vuelta. Ideal para totales.
   ---------------------------------------------------------------- */
seccion("5. reduce");

const sumaNotas = estudiantes.reduce((total, e) => total + e.nota, 0);
console.log("Suma de notas:", sumaNotas);
console.log("Promedio:", (sumaNotas / estudiantes.length).toFixed(2));

const carrito = [
    { producto: "Café", precio: 8000, cantidad: 2 },
    { producto: "Arepa", precio: 5000, cantidad: 3 },
];
const totalCarrito = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0,
);
console.log("Total del carrito:", totalCarrito);

/* ----------------------------------------------------------------
   6. ENCADENAR MÉTODOS
   Como map y filter devuelven arrays, se pueden encadenar. Se leen de
   arriba hacia abajo, como una receta.
   ---------------------------------------------------------------- */
seccion("6. Encadenar");

const mejores = estudiantes
    .filter((e) => e.nota >= 4) // 1. los de nota alta
    .map((e) => e.nombre.toUpperCase()); // 2. solo su nombre en mayúsculas

console.log("Cuadro de honor:", mejores);

/* ================================================================
   ⚠ ERRORES COMUNES
   - Olvidar el return cuando el callback usa llaves:
     map((e) => { e.nombre })  devuelve [undefined, …].
     Escribe map((e) => e.nombre) o map((e) => { return e.nombre; }).
   - Usar forEach esperando un resultado: siempre devuelve undefined.
   - Confundir find (un elemento) con filter (un array).
   - Olvidar el valor inicial de reduce (el 0 al final).

   🔎 PARA PROFUNDIZAR
   - MDN · map: https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/map
   - MDN · filter: https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
   - javascript.info · Métodos de arrays: https://es.javascript.info/array-methods
   - Investiga: every(), findIndex() y sort() (¡ojo: sort cambia el
     array original!).
   ================================================================ */
