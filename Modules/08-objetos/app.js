/* ================================================================
   MÓDULO 8 · OBJETOS Y JSON
   ================================================================
   Al terminar, podrás:
     - Crear objetos y leer, cambiar, agregar y eliminar propiedades.
     - Trabajar con objetos anidados y arrays de objetos.
     - Recorrer un objeto y convertirlo a JSON y de vuelta.

   Cómo estudiar este módulo: abre index.html con Live Server y la
   consola (F12). Agrega propiedades y observa la salida.
   ================================================================ */

/* ----------------------------------------------------------------
   1. CREAR Y LEER
   Un objeto agrupa los datos de una misma cosa en pares
   propiedad: valor, separados por comas.
   Se lee con punto: objeto.propiedad
   ---------------------------------------------------------------- */
seccion("1. Crear y leer");

const estudiante = {
    nombre: "Ana",
    codigo: "220123456",
    semestre: 3,
    activo: true,
};

console.log(estudiante);
console.log("Nombre:", estudiante.nombre);
console.log("Semestre:", estudiante.semestre);

// Con corchetes, cuando el nombre de la propiedad está en una variable:
const campo = "codigo";
console.log("Código:", estudiante[campo]);

console.log("Propiedad que no existe:", estudiante.correo); // undefined

/* ----------------------------------------------------------------
   2. CAMBIAR, AGREGAR Y ELIMINAR
   ---------------------------------------------------------------- */
seccion("2. Cambiar, agregar y eliminar");

estudiante.semestre = 4; // cambiar
estudiante.correo = "ana@uceva.edu.co"; // agregar
delete estudiante.activo; // eliminar
console.log(estudiante);

/* ----------------------------------------------------------------
   3. OBJETOS ANIDADOS Y MÉTODOS
   Una propiedad puede guardar otro objeto, un array o una función
   (en ese caso se llama método). Dentro de un método, this es el
   propio objeto.
   ---------------------------------------------------------------- */
seccion("3. Objetos anidados y métodos");

const curso = {
    nombre: "Programación Web 1",
    docente: { nombre: "Jesus", correo: "docente@uceva.edu.co" },
    temas: ["HTML", "CSS", "JavaScript"],
    describir() {
        return `${this.nombre}: ${this.temas.length} temas`;
    },
};

console.log("Docente:", curso.docente.nombre);
console.log("Segundo tema:", curso.temas[1]);
console.log(curso.describir());

/* ----------------------------------------------------------------
   4. ARRAYS DE OBJETOS
   La forma más común de representar listas de datos: productos,
   estudiantes, publicaciones… Así llegan los datos de una API.
   ---------------------------------------------------------------- */
seccion("4. Arrays de objetos");

const productos = [
    { id: 1, nombre: "Café", precio: 8000 },
    { id: 2, nombre: "Arepa", precio: 5000 },
    { id: 3, nombre: "Jugo", precio: 6000 },
];

console.log("Primer producto:", productos[0].nombre);

for (const producto of productos) {
    console.log(`${producto.nombre}: $ ${producto.precio}`);
}

/* ----------------------------------------------------------------
   5. RECORRER UN OBJETO
   Object.keys    → array con los nombres de las propiedades
   Object.values  → array con los valores
   Object.entries → array de pares [propiedad, valor]
   ---------------------------------------------------------------- */
seccion("5. Recorrer un objeto");

const libro = {
    titulo: "Eloquent JavaScript",
    autor: "Marijn Haverbeke",
    paginas: 472,
};

console.log("keys:", Object.keys(libro));
console.log("values:", Object.values(libro));

// [propiedad, valor] toma los dos datos de cada par (desestructuración, módulo 10).
for (const [propiedad, valor] of Object.entries(libro)) {
    console.log(`${propiedad}: ${valor}`);
}

/* ----------------------------------------------------------------
   6. JSON
   JSON es un formato de TEXTO para guardar y enviar datos. Las APIs
   lo usan para comunicarse. Se parece a un objeto, pero las
   propiedades y los textos van siempre entre comillas dobles.
     JSON.stringify(objeto) → texto JSON
     JSON.parse(texto)      → objeto
   ---------------------------------------------------------------- */
seccion("6. JSON");

const texto = JSON.stringify(libro);
console.log(texto, "→", typeof texto);

const deVuelta = JSON.parse(texto);
console.log(deVuelta.titulo, "→", typeof deVuelta);

/* ================================================================
   ⚠ ERRORES COMUNES
   - Olvidar las comas entre propiedades, o usar = en lugar de :.
   - Leer una propiedad de algo undefined:
     ✖ Cannot read properties of undefined (reading 'nombre').
     Revisa que el objeto exista y que el nombre esté bien escrito.
   - Escribir JSON con comillas simples o sin comillas en las
     propiedades: JSON.parse falla.

   🔎 PARA PROFUNDIZAR
   - MDN · Trabajando con objetos:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Working_with_objects
   - MDN · JSON: https://developer.mozilla.org/es/docs/Learn/JavaScript/Objects/JSON
   - javascript.info · Objetos: https://es.javascript.info/object
   ================================================================ */
