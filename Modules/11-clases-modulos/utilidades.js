/* ================================================================
   MÓDULO 11 · utilidades.js
   Un módulo puede exportar varias cosas: funciones, constantes,
   clases… Cada export con nombre se importa con el mismo nombre
   entre llaves: import { formatearNota, NOTA_MINIMA } from "./utilidades.js";
   ================================================================ */

export const NOTA_MINIMA = 3;

export function formatearNota(nota) {
    return nota.toFixed(1);
}

export const obtenerEstado = (promedio) =>
    promedio >= NOTA_MINIMA ? "Aprobó" : "Reprobó";

// Esta función NO se exporta: solo se puede usar dentro de este archivo.
function mensajeInterno() {
    return "Nadie fuera de utilidades.js puede llamarme";
}

console.log(`utilidades.js cargado. ${mensajeInterno()}.`);
