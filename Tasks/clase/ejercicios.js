/* ================================================================
   EJERCICIOS PARA RESOLVER EN CLASE
   ================================================================
   Cinco ejercicios de lógica, arrays y objetos, de menor a mayor
   dificultad. Se resuelven en clase con el docente si queda tiempo.
   No hacen parte del taller ni son evaluables.

   Cómo trabajar: abre Tasks/clase/index.html con Live Server y la
   consola (F12). Escribe la solución debajo de cada enunciado.
   ================================================================ */

/* ----------------------------------------------------------------
   EJERCICIO 1 · Par o impar · Condicionales y bucles
   - Para cada número del array numeros, muestra si es par o
     impar y si es positivo, negativo o cero.
   - Al final, muestra cuántos números pares hay.
   ---------------------------------------------------------------- */
seccion("Ejercicio 1 · Par o impar");

const numeros = [7, -2, 0, 15, 8, -9];

/* ----------------------------------------------------------------
   EJERCICIO 2 · FizzBuzz · Lógica con condicionales
   - Muestra los números del 1 al 30, pero:
   - si el número es múltiplo de 3, muestra "Fizz"; si es
     múltiplo de 5, "Buzz"; y si es múltiplo de ambos,
     "FizzBuzz".
   - Pregunta para la clase: ¿por qué importa el orden de las
     condiciones?
   ---------------------------------------------------------------- */
seccion("Ejercicio 2 · FizzBuzz");

/* ----------------------------------------------------------------
   EJERCICIO 3 · Palíndromos · Textos, funciones y arrays
   - Crea la función esPalindromo(texto) que retorne true si el
     texto se lee igual al derecho y al revés.
   - Ignora los espacios y las mayúsculas: "Anita lava la tina"
     es un palíndromo.
   - Resuélvelo primero con un bucle que recorra el texto al
     revés y luego con split, reverse y join.
   - Prueba la función con cada texto del array textos.
   ---------------------------------------------------------------- */
seccion("Ejercicio 3 · Palíndromos");

const textos = ["Oso", "JavaScript", "Anita lava la tina", "Reconocer"];

/* ----------------------------------------------------------------
   EJERCICIO 4 · Inventario de la tienda · Arrays de objetos
   - Calcula el valor total del inventario (precio × stock de
     cada producto).
   - Muestra los productos con stock bajo (menos de 5 unidades).
   - Encuentra el producto más caro.
   - Crea un array nuevo con los precios aumentados un 10 %, sin
     modificar el original.
   ---------------------------------------------------------------- */
seccion("Ejercicio 4 · Inventario de la tienda");

const inventario = [
    { nombre: "Cuaderno", precio: 6500, stock: 40 },
    { nombre: "Calculadora", precio: 55000, stock: 3 },
    { nombre: "Memoria USB", precio: 32000, stock: 12 },
    { nombre: "Audífonos", precio: 89000, stock: 2 },
];

/* ----------------------------------------------------------------
   EJERCICIO 5 · Conteo de votos · Objetos como contadores
   - Cuenta los votos de cada candidato y guárdalos en un objeto,
     por ejemplo { Ana: 4, Luis: 3 }.
   - Muestra los resultados de cada candidato con su porcentaje
     (un decimal).
   - Encuentra al ganador. Si hay empate, muéstralo.
   - Reto: ignora los votos vacíos ("") y cuéntalos aparte como
     votos en blanco.
   ---------------------------------------------------------------- */
seccion("Ejercicio 5 · Conteo de votos");

const votos = [
    "Ana",
    "Luis",
    "Ana",
    "Sara",
    "",
    "Luis",
    "Ana",
    "Sara",
    "Ana",
    "",
    "Luis",
];
