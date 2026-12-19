/* ----------------------------------------------------------------
   EJERCICIO 7 · Ficha de estudiante (módulo 8)
   - Cambia la edad, agrega una materia al array materias y
     agrega la propiedad semestre.
   - Muestra la ciudad del acudiente (objeto anidado).
   - Elimina la propiedad telefono.
   - Recorre las propiedades con Object.entries y muéstralas como
     "propiedad: valor".
   - Convierte el objeto a texto con JSON.stringify y muestra el
     resultado y su tipo.
   ---------------------------------------------------------------- */

seccion("Ejercicio 7 · Ficha de estudiante");

const estudiante = {
    nombre: "Laura",
    edad: 20,
    carrera: "Ingeniería de Sistemas",
    telefono: "3001234567",
    materias: ["Matemáticas", "Programación"],
    acudiente: { nombre: "Marta", ciudad: "Tuluá" },
};

// Escribe tu solución aquí
