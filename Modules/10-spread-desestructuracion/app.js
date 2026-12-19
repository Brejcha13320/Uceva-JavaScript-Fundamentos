/* ================================================================
   MÓDULO 10 · REFERENCIAS, SPREAD Y DESESTRUCTURACIÓN
   ================================================================
   Al terminar, podrás:
     - Entender por qué copiar un objeto con = no crea una copia.
     - Copiar y combinar arrays y objetos con spread (...).
     - Extraer valores con desestructuración.
     - Leer datos que pueden no existir con ?. y ??.

   Esta sintaxis aparece todo el tiempo en Angular y en código moderno.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola (F12). Compara los valores originales con las copias.
   ================================================================ */

/* ----------------------------------------------------------------
   1. EL PROBLEMA DE LA REFERENCIA
   Una variable con un objeto o un array no guarda los datos: guarda
   una REFERENCIA (la dirección) a ellos. Con = se copia la dirección,
   así que ambas variables apuntan a lo mismo.
   ---------------------------------------------------------------- */
seccion("1. Copiar con = (referencia)");

const original = { nombre: "Juan", edad: 30 };
const copiaFalsa = original;

copiaFalsa.nombre = "Carlos";
console.log("original:", original); // ¡también cambió!
console.log("copiaFalsa:", copiaFalsa);
console.log("¿Son el mismo objeto?", original === copiaFalsa);

/* ----------------------------------------------------------------
   2. SPREAD (...) PARA COPIAR
   ... "esparce" los elementos o propiedades dentro de un array u
   objeto nuevo. Así se crea una copia independiente.
   (Es una copia superficial: los objetos internos siguen compartidos.)
   ---------------------------------------------------------------- */
seccion("2. Copiar con spread");

const persona = { nombre: "Juan", edad: 30 };
const copia = { ...persona };

copia.nombre = "Carlos";
console.log("persona:", persona); // no cambió
console.log("copia:", copia);

const numeros = [1, 2, 3];
const copiaNumeros = [...numeros];
copiaNumeros.push(4);
console.log("numeros:", numeros, "copiaNumeros:", copiaNumeros);

/* ----------------------------------------------------------------
   3. SPREAD PARA COMBINAR Y ACTUALIZAR
   Las propiedades que se escriben después sobrescriben a las
   anteriores. Así se "actualiza" un objeto sin modificar el original,
   una práctica muy usada en Angular.
   ---------------------------------------------------------------- */
seccion("3. Combinar y actualizar");

const grupo1 = ["Ana", "Juan"];
const grupo2 = ["Pedro", "Laura"];
const todos = [...grupo1, ...grupo2, "Sara"];
console.log("Combinados:", todos);

const producto = { id: 1, nombre: "Café", precio: 8000 };
const actualizado = { ...producto, precio: 9000 };
console.log("producto:", producto);
console.log("actualizado:", actualizado);

// Agregar a una lista sin modificar la original:
const carrito = [{ id: 1, cantidad: 1 }];
const nuevoCarrito = [...carrito, { id: 2, cantidad: 3 }];
console.log("Carrito nuevo:", nuevoCarrito);

/* ----------------------------------------------------------------
   4. DESESTRUCTURACIÓN
   Extrae valores de un array (por posición) o de un objeto (por
   nombre de propiedad) y los guarda en variables.
   ---------------------------------------------------------------- */
seccion("4. Desestructuración");

const colores = ["Rojo", "Azul", "Verde"];
const [primero, segundo] = colores;
console.log("Array:", primero, segundo);

const estudiante = { nombre: "María", edad: 28, ciudad: "Tuluá" };
const { nombre, ciudad } = estudiante;
console.log("Objeto:", nombre, ciudad);

// Renombrar y dar un valor por defecto:
const config = { tema: "oscuro" };
const { tema: temaActual, idioma = "español" } = config;
console.log("Renombrar y por defecto:", temaActual, idioma);

// En los parámetros de una función:
const presentar = ({ nombre, edad }) => `${nombre} tiene ${edad} años`;
console.log(presentar(estudiante));

/* ----------------------------------------------------------------
   5. ENCADENAMIENTO OPCIONAL (?.) Y VALOR POR DEFECTO (??)
   ?. lee una propiedad solo si lo anterior existe; si no, devuelve
   undefined en lugar de lanzar un error.
   ?? da un valor por defecto cuando lo de la izquierda es null o
   undefined.
   ---------------------------------------------------------------- */
seccion("5. ?. y ??");

const usuario = { nombre: "Luis", direccion: null };

console.log("Ciudad:", usuario.direccion?.ciudad); // undefined, sin error
console.log("Ciudad:", usuario.direccion?.ciudad ?? "Sin ciudad");
// Sin ?. la línea anterior fallaría:
// usuario.direccion.ciudad   // ✖ Cannot read properties of null

/* ================================================================
   ⚠ ERRORES COMUNES
   - Creer que = copia un objeto o un array: solo copia la referencia.
   - Desestructurar con un nombre que no existe en el objeto: la
     variable queda undefined.
   - Olvidar los tres puntos: [grupo1, grupo2] crea un array de
     arrays, no uno combinado.

   🔎 PARA PROFUNDIZAR
   - MDN · Sintaxis spread:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Spread_syntax
   - MDN · Desestructuración:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
   - javascript.info · Desestructuración: https://es.javascript.info/destructuring-assignment
   - Investiga: structuredClone() para copias profundas.
   ================================================================ */
