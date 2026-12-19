/* ================================================================
   MÓDULO 6 · FUNCIONES
   ================================================================
   Al terminar, podrás:
     - Declarar funciones con parámetros, valores por defecto y return.
     - Escribir funciones flecha.
     - Pasar una función como argumento a otra (callback), la base de
       los eventos y de los métodos de arrays.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola (F12). Llama las funciones con otros argumentos.
   ================================================================ */

/* ----------------------------------------------------------------
   1. DECLARAR Y LLAMAR
   Declarar: function + nombre + (parámetros) + { cuerpo }.
   Llamar: nombre + (argumentos). Una función declarada no hace nada
   hasta que se llama.
   Consejo: nombra las funciones con un verbo (calcular, mostrar…).
   ---------------------------------------------------------------- */
seccion("1. Declarar y llamar");

function saludar() {
    console.log("¡Hola! Bienvenido al curso.");
}

saludar();
saludar(); // se reutiliza cuantas veces quieras

/* ----------------------------------------------------------------
   2. PARÁMETROS Y VALORES POR DEFECTO
   Los parámetros son los datos que recibe la función.
   Si no se envía un argumento, el parámetro vale undefined, a menos
   que le pongas un valor por defecto.
   ---------------------------------------------------------------- */
seccion("2. Parámetros");

function saludarA(nombre = "invitado") {
    console.log(`Hola, ${nombre}`);
}

saludarA("Ana");
saludarA("Luis");
saludarA(); // usa el valor por defecto

/* ----------------------------------------------------------------
   3. RETURN: DEVOLVER UN RESULTADO
   return entrega un valor a quien llamó la función y termina su
   ejecución. Así el resultado se puede guardar y reutilizar.
   Mostrar (console.log) no es lo mismo que devolver (return).
   ---------------------------------------------------------------- */
seccion("3. return");

function calcularTotal(precio, cantidad) {
    return precio * cantidad;
}

const total = calcularTotal(12000, 3);
console.log("Total:", total);
console.log("Total con IVA:", calcularTotal(12000, 3) * 1.19);

function obtenerEstado(nota) {
    if (nota >= 3) {
        return "Aprobó";
    }
    return "Reprobó"; // solo llega aquí si no se cumplió el if
}

console.log(obtenerEstado(4.2), obtenerEstado(2.1));

/* ----------------------------------------------------------------
   4. FUNCIONES FLECHA
   Forma moderna y corta de escribir funciones. Se guardan en una
   const. Si el cuerpo es una sola expresión, se pueden quitar las
   llaves y el return (retorno implícito).
   Las usaremos en eventos, métodos de arrays y en Angular.
   ---------------------------------------------------------------- */
seccion("4. Funciones flecha");

const sumar = (a, b) => {
    return a + b;
};

const multiplicar = (a, b) => a * b; // retorno implícito
const duplicar = (n) => n * 2; // un parámetro
const obtenerFecha = () => new Date().getFullYear(); // sin parámetros

console.log(sumar(2, 3), multiplicar(4, 5), duplicar(21), obtenerFecha());

/* ----------------------------------------------------------------
   5. FUNCIONES COMO ARGUMENTO (CALLBACKS)
   En JavaScript una función es un valor: se puede guardar en una
   variable y pasar a otra función. A la función que se pasa se le
   llama callback.
   Ojo: se pasa el nombre SIN paréntesis. Con paréntesis se ejecutaría
   de inmediato.
   ---------------------------------------------------------------- */
seccion("5. Callbacks");

function aplicarATodos(numeros, operacion) {
    for (const n of numeros) {
        console.log(`${n} → ${operacion(n)}`);
    }
}

aplicarATodos([1, 2, 3], duplicar);
aplicarATodos([1, 2, 3], (n) => n ** 2); // callback escrito ahí mismo

// Así funcionan los eventos (módulo 13) y los métodos de arrays (módulo 9):
// boton.addEventListener("click", () => { … });
// lista.map((elemento) => …);

/* ================================================================
   ⚠ ERRORES COMUNES
   - Declarar la función y nunca llamarla.
   - Confundir console.log con return: si la función solo muestra el
     resultado, no puedes guardarlo en una variable (será undefined).
   - Escribir código después de return: nunca se ejecuta.
   - Pasar un callback con paréntesis: aplicarATodos(lista, duplicar())
     ejecuta duplicar antes de tiempo.

   🔎 PARA PROFUNDIZAR
   - MDN · Funciones:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Functions
   - javascript.info · Funciones: https://es.javascript.info/function-basics
   - javascript.info · Funciones flecha: https://es.javascript.info/arrow-functions-basics
   - Investiga: ¿qué es el alcance (scope) de una variable dentro de
     una función?
   ================================================================ */
