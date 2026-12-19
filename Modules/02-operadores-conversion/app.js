/* ================================================================
   MÓDULO 2 · OPERADORES Y CONVERSIÓN DE TIPOS
   ================================================================
   Al terminar, podrás:
     - Hacer cálculos con los operadores aritméticos y de asignación.
     - Comparar valores con === y combinar condiciones con && || !.
     - Convertir textos en números y reconocer los valores truthy y falsy.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola (F12). Cambia los números y observa los resultados.
   ================================================================ */

/* ----------------------------------------------------------------
   1. ARITMÉTICOS
   + suma   - resta   * multiplicación   / división
   % residuo (lo que sobra de una división)   ** potencia
   ---------------------------------------------------------------- */
seccion("1. Operadores aritméticos");

const a = 10;
const b = 3;

console.log("10 + 3 =", a + b);
console.log("10 - 3 =", a - b);
console.log("10 * 3 =", a * b);
console.log("10 / 3 =", a / b);
console.log("10 % 3 =", a % b); // 1: sirve para saber si un número es par
console.log("10 ** 3 =", a ** b);
console.log("¿10 es par?", a % 2 === 0);

/* ----------------------------------------------------------------
   2. ASIGNACIÓN
   = guarda un valor. += -= *= actualizan a partir del valor actual.
   ++ suma 1 y -- resta 1.
   ---------------------------------------------------------------- */
seccion("2. Operadores de asignación");

let likes = 10;
likes += 5; // igual que: likes = likes + 5
console.log("likes += 5 →", likes);
likes -= 2;
console.log("likes -= 2 →", likes);
likes++;
console.log("likes++ →", likes);

/* ----------------------------------------------------------------
   3. COMPARACIÓN
   Devuelven true o false. Usa SIEMPRE === y !== :
   comparan el valor Y el tipo. == y != convierten los tipos antes de
   comparar y dan resultados inesperados.
   ---------------------------------------------------------------- */
seccion("3. Operadores de comparación");

const nota = 3.8;
console.log("nota >= 3 →", nota >= 3);
console.log("nota < 3 →", nota < 3);
console.log("5 === 5 →", 5 === 5);
console.log('5 === "5" →', 5 === "5"); // false: número vs texto
console.log('5 == "5" →', 5 == "5"); // true: == convierte (evítalo)
console.log('"Ana" !== "ana" →', "Ana" !== "ana");

/* ----------------------------------------------------------------
   4. LÓGICOS
   && (y): true solo si ambas condiciones son verdaderas.
   || (o): true si al menos una es verdadera.
   !  (no): invierte el valor.
   ---------------------------------------------------------------- */
seccion("4. Operadores lógicos");

const edad = 20;
const tieneCarne = false;

console.log("Mayor de edad Y con carné:", edad >= 18 && tieneCarne);
console.log("Mayor de edad O con carné:", edad >= 18 || tieneCarne);
console.log("No tiene carné:", !tieneCarne);

/* ----------------------------------------------------------------
   5. CONVERSIÓN DE TIPOS
   Todo lo que se lee de un formulario o de la URL es TEXTO.
   Antes de sumar, conviértelo a número.
   ---------------------------------------------------------------- */
seccion("5. Conversión de tipos");

const cantidadTexto = "5";

console.log('"5" + 2 =', cantidadTexto + 2); // "52": une textos
console.log('Number("5") + 2 =', Number(cantidadTexto) + 2);
console.log('parseInt("12 años") =', parseInt("12 años"));
console.log('parseFloat("4.5") =', parseFloat("4.5"));
console.log("String(2026) =", String(2026), typeof String(2026));

// NaN significa "Not a Number": el resultado de una conversión fallida.
const resultado = Number("hola");
console.log('Number("hola") =', resultado);
console.log("¿Es NaN?", Number.isNaN(resultado));

/* ----------------------------------------------------------------
   6. TRUTHY Y FALSY
   En una condición, todo valor se comporta como true o false.
   Son FALSY: false, 0, "" (texto vacío), null, undefined y NaN.
   Todo lo demás es TRUTHY.
   Boolean(valor) muestra cómo se comporta un valor.
   ---------------------------------------------------------------- */
seccion("6. Truthy y falsy");

console.log('Boolean("") →', Boolean(""));
console.log('Boolean("Ana") →', Boolean("Ana"));
console.log("Boolean(0) →", Boolean(0));
console.log("Boolean(null) →", Boolean(null));
console.log("Boolean([]) →", Boolean([])); // un array vacío es truthy

/* ================================================================
   ⚠ ERRORES COMUNES
   - Comparar con == en lugar de ===.
   - Usar = (asignar) dentro de un if en lugar de === (comparar).
   - Sumar valores de un formulario sin convertirlos: "5" + 2 = "52".
   - Comparar con NaN usando ===: NaN === NaN es false. Usa
     Number.isNaN().

   🔎 PARA PROFUNDIZAR
   - MDN · Expresiones y operadores:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Expressions_and_operators
   - javascript.info · Comparaciones: https://es.javascript.info/comparison
   - javascript.info · Conversiones de tipos: https://es.javascript.info/type-conversions
   - Investiga: Math.round(), Math.floor(), Math.random() y toFixed().
   ================================================================ */
