/* ================================================================
   MÓDULO 11 · estudiante.js
   Este archivo define una clase y la EXPORTA para que otros archivos
   puedan usarla. Lee primero app.js y vuelve aquí cuando lo indique.
   ================================================================ */

/* ----------------------------------------------------------------
   UNA CLASE ES UN MOLDE PARA CREAR OBJETOS
   Todos los objetos creados con el mismo molde tienen las mismas
   propiedades y los mismos métodos, pero cada uno con sus datos.
   Nombre de la clase: en PascalCase (primera letra en mayúscula).
   ---------------------------------------------------------------- */
export class Estudiante {
    // constructor: se ejecuta al crear un objeto con new.
    // Recibe los datos iniciales y los guarda en this.
    constructor(nombre, codigo, notas = []) {
        this.nombre = nombre; // this es el objeto que se está creando
        this.codigo = codigo;
        this.notas = notas;
    }

    // Métodos: funciones que pertenecen a la clase.
    // Se escriben sin la palabra function.
    agregarNota(nota) {
        this.notas.push(nota);
    }

    calcularPromedio() {
        if (this.notas.length === 0) {
            return 0;
        }
        const suma = this.notas.reduce((total, nota) => total + nota, 0);
        return suma / this.notas.length;
    }

    estaAprobado() {
        return this.calcularPromedio() >= 3;
    }
}
