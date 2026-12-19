/* ================================================================
   MÓDULO 7 · ARRAYS
   ================================================================
   Al terminar, podrás:
     - Crear listas y acceder a sus elementos por índice.
     - Agregar, quitar y buscar elementos.
     - Recorrer un array.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola (F12). Agrega y quita elementos y observa cómo cambia la
   lista.
   ================================================================ */

/* ----------------------------------------------------------------
   1. CREAR Y LEER
   Los elementos van entre corchetes y separados por comas.
   Las posiciones (índices) empiezan en 0.
   ---------------------------------------------------------------- */
seccion("1. Crear y leer");

const cursos = ["HTML", "CSS", "JavaScript"];

console.log(cursos);
console.log("Primero (índice 0):", cursos[0]);
console.log("Tercero (índice 2):", cursos[2]);
console.log("Cantidad (length):", cursos.length);
console.log("Último:", cursos[cursos.length - 1]);
console.log("Índice que no existe:", cursos[10]); // undefined

/* ----------------------------------------------------------------
   2. MODIFICAR
   Aunque el array sea const, su CONTENIDO sí se puede cambiar:
   const solo impide reasignar la variable completa.
   ---------------------------------------------------------------- */
seccion("2. Modificar un elemento");

cursos[2] = "JS";
console.log(cursos);

/* ----------------------------------------------------------------
   3. AGREGAR Y QUITAR
   push    agrega al final        pop    quita el último
   unshift agrega al inicio       shift  quita el primero
   splice(posición, cantidad) quita elementos desde una posición.
   Estos métodos CAMBIAN el array original.
   ---------------------------------------------------------------- */
seccion("3. Agregar y quitar");

const tareas = ["Leer", "Practicar"];

tareas.push("Entregar taller");
console.log("push:", tareas);

tareas.unshift("Ver la clase");
console.log("unshift:", tareas);

const ultima = tareas.pop();
console.log("pop quitó:", ultima, "→", tareas);

tareas.shift();
console.log("shift:", tareas);

tareas.push("Repasar", "Descansar");
tareas.splice(1, 1); // desde la posición 1, quita 1 elemento
console.log("splice(1, 1):", tareas);

/* ----------------------------------------------------------------
   4. BUSCAR
   includes  ¿está el valor? (true/false)
   indexOf   ¿en qué posición está? (-1 si no está)
   ---------------------------------------------------------------- */
seccion("4. Buscar");

const lenguajes = ["HTML", "CSS", "JavaScript", "TypeScript"];

console.log('includes("CSS"):', lenguajes.includes("CSS"));
console.log('includes("Python"):', lenguajes.includes("Python"));
console.log('indexOf("JavaScript"):', lenguajes.indexOf("JavaScript"));
console.log('indexOf("Python"):', lenguajes.indexOf("Python"));

/* ----------------------------------------------------------------
   5. RECORRER Y UNIR
   for...of recorre cada elemento. join convierte el array en texto.
   ---------------------------------------------------------------- */
seccion("5. Recorrer y unir");

for (const lenguaje of lenguajes) {
    console.log(`- ${lenguaje}`);
}

console.log("join:", lenguajes.join(", "));

/* ================================================================
   ⚠ ERRORES COMUNES
   - Olvidar que el primer índice es 0: lista[1] es el SEGUNDO.
   - Usar lista[lista.length] para el último: no existe (undefined).
     El último es lista[lista.length - 1].
   - Confundir push (agrega al final) con unshift (al inicio).
   - Pensar que const congela el array: solo impide reasignarlo.

   🔎 PARA PROFUNDIZAR
   - MDN · Array:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array
   - javascript.info · Arrays: https://es.javascript.info/array
   - Investiga: slice() frente a splice(), y el método at(-1).
   ================================================================ */
