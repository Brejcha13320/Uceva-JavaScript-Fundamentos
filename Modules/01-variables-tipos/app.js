/* ================================================================
   MÓDULO 1 · VARIABLES Y TIPOS DE DATOS
   ================================================================
   Al terminar, podrás:
     - Mostrar valores en la consola con console.log.
     - Declarar variables con const y let, y saber cuándo usar cada una.
     - Reconocer los tipos de datos principales y consultarlos con typeof.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola del navegador (F12 → Console). Lee cada bloque de este
   archivo, cambia los valores, guarda y observa la salida.
   ================================================================ */

/* ----------------------------------------------------------------
   1. CONSOLE.LOG: TU PRIMERA HERRAMIENTA
   console.log() muestra en la consola lo que le pases entre paréntesis.
   Puedes pasarle varios valores separados por comas.
   ---------------------------------------------------------------- */
seccion("1. console.log");

console.log("¡Hola desde JavaScript!");
console.log("Puedo mostrar varios valores:", 2026, true);

/* ----------------------------------------------------------------
   2. CONST: VALORES QUE NO SE REASIGNAN
   Úsala por defecto. Si intentas cambiar su valor, JavaScript lanza
   un error.
   ---------------------------------------------------------------- */
seccion("2. const");

const universidad = "UCEVA";
const notaMinima = 3.0;
console.log(universidad, notaMinima);

// Quita las dos barras de la siguiente línea, guarda y mira la consola:
// universidad = "Otra";   // ✖ TypeError: Assignment to constant variable.

/* ----------------------------------------------------------------
   3. LET: VALORES QUE CAMBIAN
   Úsala solo cuando el valor deba cambiar: contadores, acumuladores,
   respuestas del usuario…
   ---------------------------------------------------------------- */
seccion("3. let");

let semestre = 1;
console.log("Semestre inicial:", semestre);

semestre = 2; // reasignar: sin let, la variable ya existe
console.log("Semestre actual:", semestre);

/* ----------------------------------------------------------------
   4. VAR: LA FORMA ANTIGUA
   Antes de 2015 solo existía var. Tiene reglas de alcance confusas,
   por eso hoy se usan const y let. La verás en tutoriales viejos:
   reconócela, pero no la uses.
   ---------------------------------------------------------------- */
seccion("4. var (solo para reconocerla)");

var ciudad = "Tuluá";
console.log(ciudad);

/* ----------------------------------------------------------------
   5. TIPOS DE DATOS PRIMITIVOS
   typeof dice de qué tipo es un valor.
   ---------------------------------------------------------------- */
seccion("5. Tipos primitivos");

const nombre = "Ana"; // string: texto entre comillas
const edad = 19; // number: enteros y decimales
const promedio = 4.2; // number también
const matriculado = true; // boolean: true o false
let telefono; // undefined: declarada, sin valor
const foto = null; // null: vacía a propósito

console.log(nombre, typeof nombre);
console.log(edad, typeof edad);
console.log(promedio, typeof promedio);
console.log(matriculado, typeof matriculado);
console.log(telefono, typeof telefono);
console.log(foto, typeof foto); // "object": un error histórico del lenguaje

// Ojo: "19" (con comillas) es texto; 19 (sin comillas) es número.
console.log(typeof "19", typeof 19);

/* ----------------------------------------------------------------
   6. ARRAYS Y OBJETOS (vistazo rápido)
   Guardan varios valores en una sola variable. Se estudian a fondo
   en los módulos 7 y 8.
   ---------------------------------------------------------------- */
seccion("6. Arrays y objetos");

const cursos = ["HTML", "CSS", "JavaScript"]; // lista ordenada
const estudiante = { nombre: "Ana", semestre: 2 }; // datos con nombre

console.log(cursos, typeof cursos);
console.log(estudiante, typeof estudiante);
console.log("¿cursos es un array?", Array.isArray(cursos));

/* ================================================================
   ⚠ ERRORES COMUNES
   - Reasignar una const: usa let si el valor debe cambiar.
   - Escribir mal el nombre: nombre y Nombre son variables distintas
     (✖ ReferenceError: Nombre is not defined).
   - Usar una variable antes de declararla con let o const.
   - Olvidar las comillas en un texto: Ana sin comillas se interpreta
     como una variable.

   🔎 PARA PROFUNDIZAR
   - MDN · Gramática y tipos:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Grammar_and_types
   - javascript.info · Variables: https://es.javascript.info/variables
   - javascript.info · Tipos de datos: https://es.javascript.info/types
   - Investiga: ¿qué es el "alcance de bloque" (block scope) de let y
     const, y por qué var no lo respeta?
   ================================================================ */
