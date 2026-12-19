/* ----------------------------------------------------------------
   EJERCICIO 11 · Copias y desestructuración (módulo 10)
   - Crea una “copia” de usuario con = y cambia su nombre.
     Muestra ambos objetos.
   - Crea una copia con spread, cambia su nombre y muestra ambos.
     Explica en un comentario por qué los resultados son
     distintos.
   - Crea usuarioActualizado con spread, cambiando solo la edad.
   - De computador, extrae marca y ram con desestructuración,
     renombra almacenamiento como ssd y da el valor por defecto
     "Integrada" a tarjetaGrafica.
   - Muestra un texto con esos cuatro valores.
   ---------------------------------------------------------------- */

seccion("Ejercicio 11 · Copias y desestructuración");

const usuario = { nombre: "Carlos", edad: 30 };
const computador = {
    marca: "Lenovo",
    procesador: "Intel i7",
    ram: 16,
    almacenamiento: 512,
};

// Escribe tu solución aquí
