/* ----------------------------------------------------------------
   EJERCICIO 5 · Validador de contraseñas (módulos 3, 5 y 6)
   - Crea la función validarContrasena(usuario, contrasena) que
     retorne un array con los problemas encontrados. Si la
     contraseña es válida, el array queda vacío.
   - Reglas: al menos 8 caracteres; sin espacios; al menos un
     número (recorre el texto con for...of y usa
     "0123456789".includes(caracter)); y no puede contener el
     nombre de usuario, sin importar mayúsculas y minúsculas.
   - Prueba la función con las contraseñas del array pruebas y
     muestra "Contraseña válida" o la lista de problemas de cada
     una.
   ---------------------------------------------------------------- */

seccion("Ejercicio 5 · Validador de contraseñas");

const usuario = "laura";
const pruebas = [
    "hola",
    "Laura2026",
    "mi clave 123",
    "Segura2026",
    "clavesinnumero",
];

// Escribe tu solución aquí
