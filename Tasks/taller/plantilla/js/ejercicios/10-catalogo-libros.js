/* ----------------------------------------------------------------
   EJERCICIO 10 · Catálogo de libros (módulo 9)
   - Encuentra el libro con id 2.
   - Obtén solo los libros disponibles.
   - Crea un array con los títulos de los libros disponibles,
     encadenando filter y map.
   - Responde con some si hay algún libro de más de 1000 páginas.
   - Calcula el total de páginas de los libros disponibles.
   ---------------------------------------------------------------- */

seccion("Ejercicio 10 · Catálogo de libros");

const libros = [
    { id: 1, titulo: "Eloquent JavaScript", paginas: 472, disponible: true },
    { id: 2, titulo: "Clean Code", paginas: 464, disponible: false },
    { id: 3, titulo: "Cien años de soledad", paginas: 496, disponible: true },
    {
        id: 4,
        titulo: "Don Quijote de la Mancha",
        paginas: 1376,
        disponible: false,
    },
    { id: 5, titulo: "María", paginas: 320, disponible: true },
];

// Escribe tu solución aquí
