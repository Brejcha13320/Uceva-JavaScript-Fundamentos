/* ================================================================
   MÓDULO 5 · BUCLES
   ================================================================
   Al terminar, podrás:
     - Repetir instrucciones con for y while.
     - Recorrer los elementos de una lista con for...of.
     - Usar un acumulador y detener un bucle con break.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola (F12). Cambia los límites de los bucles y observa la salida.
   ================================================================ */

/* ----------------------------------------------------------------
   1. FOR: CUANDO SABES CUÁNTAS VECES REPETIR
   for (inicio; condición; actualización) { … }
     - inicio: se ejecuta una vez (crea el contador).
     - condición: se revisa antes de cada vuelta.
     - actualización: se ejecuta al final de cada vuelta.
   ---------------------------------------------------------------- */
seccion("1. for");

for (let i = 1; i <= 5; i++) {
    console.log(`Vuelta ${i}`);
}

// Tabla de multiplicar del 7:
const tabla = 7;
for (let i = 1; i <= 10; i++) {
    console.log(`${tabla} x ${i} = ${tabla * i}`);
}

/* ----------------------------------------------------------------
   2. WHILE: MIENTRAS UNA CONDICIÓN SEA VERDADERA
   Útil cuando no sabes cuántas vueltas habrá.
   ¡Cuidado! La condición debe volverse falsa en algún momento; si no,
   el bucle es infinito y la pestaña se congela.
   ---------------------------------------------------------------- */
seccion("2. while");

let saldo = 50000;
let meses = 0;
while (saldo > 0) {
    saldo -= 15000; // sin esta línea, el bucle nunca termina
    meses++;
}
console.log(`La deuda se paga en ${meses} meses`);

/* ----------------------------------------------------------------
   3. FOR...OF: RECORRER UNA LISTA
   Toma cada elemento del array, uno por uno. Es la forma más clara de
   recorrer listas.
   ---------------------------------------------------------------- */
seccion("3. for...of");

const cursos = ["HTML", "CSS", "JavaScript", "Angular"];

for (const curso of cursos) {
    console.log(`Curso: ${curso}`);
}

/* ----------------------------------------------------------------
   4. ACUMULADORES Y CONTADORES
   Patrón muy común: una variable con let que se actualiza en cada
   vuelta.
   ---------------------------------------------------------------- */
seccion("4. Acumuladores y contadores");

const notas = [4.5, 2.8, 3.9, 4.8, 2.5];
let suma = 0;
let aprobados = 0;

for (const nota of notas) {
    suma += nota;
    if (nota >= 3) {
        aprobados++;
    }
}

console.log("Suma:", suma);
console.log("Promedio:", (suma / notas.length).toFixed(2));
console.log("Aprobados:", aprobados);

/* ----------------------------------------------------------------
   5. BREAK Y CONTINUE
   break: sale del bucle de inmediato.
   continue: salta a la siguiente vuelta.
   ---------------------------------------------------------------- */
seccion("5. break y continue");

for (const nota of notas) {
    if (nota < 3) {
        console.log(`Primera nota reprobada: ${nota}`);
        break;
    }
}

for (let i = 1; i <= 6; i++) {
    if (i % 2 === 0) {
        continue; // se salta los pares
    }
    console.log(`Impar: ${i}`);
}

/* ================================================================
   ⚠ ERRORES COMUNES
   - Bucle infinito: la condición nunca se vuelve falsa.
   - Usar <= con length: en un array de 4 elementos, los índices van
     de 0 a 3. Escribe i < lista.length.
   - Declarar el acumulador dentro del bucle: se reinicia en cada
     vuelta. Va antes del bucle.

   🔎 PARA PROFUNDIZAR
   - MDN · Bucles e iteración:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Loops_and_iteration
   - javascript.info · Bucles: https://es.javascript.info/while-for
   - Investiga: la diferencia entre for...of y for...in.
   ================================================================ */
