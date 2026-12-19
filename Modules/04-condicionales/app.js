/* ================================================================
   MÓDULO 4 · CONDICIONALES
   ================================================================
   Al terminar, podrás:
     - Tomar decisiones con if, else if y else.
     - Combinar condiciones con && y ||.
     - Usar el operador ternario y switch en los casos que convienen.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola (F12). Cambia los valores de las variables y observa qué
   camino toma el programa.
   ================================================================ */

/* ----------------------------------------------------------------
   1. IF / ELSE
   Si la condición es verdadera, se ejecuta el primer bloque;
   si no, el bloque else.
   ---------------------------------------------------------------- */
seccion("1. if / else");

const nota = 3.8; // escala de 0 a 5: se aprueba con 3.0

if (nota >= 3) {
    console.log(`Con ${nota}: aprobó`);
} else {
    console.log(`Con ${nota}: reprobó`);
}

/* ----------------------------------------------------------------
   2. ELSE IF: VARIOS CAMINOS
   Las condiciones se evalúan en orden. Se ejecuta SOLO el primer
   bloque verdadero; los demás se ignoran. Por eso el orden importa:
   del caso más exigente al menos exigente.
   ---------------------------------------------------------------- */
seccion("2. else if");

const definitiva = 4.6;

if (definitiva >= 4.5) {
    console.log("Excelente");
} else if (definitiva >= 4) {
    console.log("Sobresaliente");
} else if (definitiva >= 3) {
    console.log("Aprobó");
} else {
    console.log("Reprobó");
}

/* ----------------------------------------------------------------
   3. CONDICIONES COMBINADAS
   ---------------------------------------------------------------- */
seccion("3. Condiciones combinadas");

const edad = 17;
const autorizacion = true;

if (edad >= 18 || autorizacion) {
    console.log("Puede inscribirse al evento");
} else {
    console.log("Necesita autorización de un acudiente");
}

// Validar un campo de formulario: no vacío Y con un formato mínimo.
const correo = "ana@uceva.edu.co";
if (correo !== "" && correo.includes("@")) {
    console.log("Correo válido");
}

/* ----------------------------------------------------------------
   4. OPERADOR TERNARIO
   Forma corta de un if/else que devuelve un valor:
       condición ? valorSiEsVerdadera : valorSiEsFalsa
   Úsalo solo para casos simples. En Angular lo verás mucho.
   ---------------------------------------------------------------- */
seccion("4. Operador ternario");

const estado = nota >= 3 ? "Aprobó" : "Reprobó";
console.log("Estado:", estado);

const stock = 0;
console.log(`Producto ${stock > 0 ? "disponible" : "agotado"}`);

/* ----------------------------------------------------------------
   5. SWITCH
   Compara UN valor contra varios casos exactos (usa ===).
   Cada caso termina con break; si lo olvidas, se ejecutan también
   los casos siguientes. default se ejecuta si ningún caso coincide.
   ---------------------------------------------------------------- */
seccion("5. switch");

const dia = "sábado";

switch (dia) {
    case "sábado":
    case "domingo":
        console.log("Fin de semana");
        break;
    case "lunes":
        console.log("Inicio de semana");
        break;
    default:
        console.log("Día entre semana");
}

/* ================================================================
   ⚠ ERRORES COMUNES
   - Usar = en la condición: if (nota = 5) asigna y siempre se cumple.
   - Ordenar mal los else if: si pones nota >= 3 primero, una nota de
     4.8 nunca llega a "Excelente".
   - Olvidar break en un switch.
   - Escribir condiciones como 3 <= nota <= 5: en JavaScript se escribe
     nota >= 3 && nota <= 5.

   🔎 PARA PROFUNDIZAR
   - MDN · if...else:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/if...else
   - javascript.info · Condicionales: https://es.javascript.info/ifelse
   - javascript.info · Operadores lógicos: https://es.javascript.info/logical-operators
   ================================================================ */
