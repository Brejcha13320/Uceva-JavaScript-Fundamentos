/* ================================================================
   MÓDULO 3 · TEXTOS Y TEMPLATE LITERALS
   ================================================================
   Al terminar, podrás:
     - Armar textos con variables usando template literals.
     - Usar los métodos de texto más comunes.
     - Dar formato a números y precios.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola (F12). Cambia los textos y observa los resultados.
   ================================================================ */

/* ----------------------------------------------------------------
   1. CONCATENAR CON +
   Funciona, pero con muchas variables se vuelve difícil de leer:
   hay que cuidar cada espacio y cada comilla.
   ---------------------------------------------------------------- */
seccion("1. Concatenar con +");

const nombre = "Ana";
const curso = "Programación Web 1";

const saludo1 = "Hola, " + nombre + ". Bienvenida a " + curso + ".";
console.log(saludo1);

/* ----------------------------------------------------------------
   2. TEMPLATE LITERALS (forma recomendada)
   Se escriben con comillas invertidas ` ` (tecla a la derecha de la
   P o con Alt + 96). Las variables y expresiones van dentro de ${ }.
   ---------------------------------------------------------------- */
seccion("2. Template literals");

const saludo2 = `Hola, ${nombre}. Bienvenida a ${curso}.`;
console.log(saludo2);

// Dentro de ${ } puede ir cualquier expresión:
const precio = 12000;
const cantidad = 3;
console.log(`Total a pagar: ${precio * cantidad}`);

// También permiten escribir en varias líneas:
const tarjeta = `
Estudiante: ${nombre}
Curso: ${curso}
`;
console.log(tarjeta);

/* ----------------------------------------------------------------
   3. MÉTODOS DE TEXTO
   Un método es una acción que se aplica al valor con un punto:
   texto.metodo(). Los textos NO se modifican: cada método devuelve
   un texto nuevo.
   ---------------------------------------------------------------- */
seccion("3. Métodos de texto");

const correo = "  Ana.Perez@UCEVA.edu.co  ";

console.log("length:", nombre.length); // cantidad de caracteres
console.log("trim():", correo.trim()); // quita espacios de los extremos
console.log("toLowerCase():", correo.trim().toLowerCase());
console.log("toUpperCase():", nombre.toUpperCase());
console.log('includes("@"):', correo.includes("@")); // ¿contiene el texto?
console.log('startsWith("Prog"):', curso.startsWith("Prog"));
console.log("slice(0, 12):", curso.slice(0, 12)); // parte del texto
console.log('replace("1", "2"):', curso.replace("1", "2"));
console.log('split(" "):', curso.split(" ")); // texto → array

/* ----------------------------------------------------------------
   4. FORMATO DE NÚMEROS
   toFixed(n) deja n decimales (devuelve un texto).
   toLocaleString("es-CO") agrega los separadores de miles de Colombia.
   ---------------------------------------------------------------- */
seccion("4. Formato de números");

const promedio = 4.16666;
console.log("toFixed(1):", promedio.toFixed(1));

const valorMatricula = 3450000;
console.log("Sin formato:", valorMatricula);
console.log("Con formato:", `$ ${valorMatricula.toLocaleString("es-CO")}`);

/* ================================================================
   ⚠ ERRORES COMUNES
   - Usar comillas normales " " en lugar de invertidas ` `: ${ } se
     muestra tal cual y no se reemplaza.
   - Olvidar que los métodos devuelven un texto nuevo: correo.trim()
     no cambia la variable correo; guarda el resultado.
   - Comparar textos sin normalizar: "ANA" === "ana" es false. Usa
     toLowerCase() en ambos lados.

   🔎 PARA PROFUNDIZAR
   - MDN · Plantillas literales:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Template_literals
   - javascript.info · Strings: https://es.javascript.info/string
   - Investiga: padStart(), repeat() e Intl.NumberFormat para dar
     formato de moneda.
   ================================================================ */
