/* ================================================================
   MÓDULO 11 · CLASES Y MÓDULOS
   ================================================================
   Al terminar, podrás:
     - Crear objetos a partir de una clase con constructor y métodos.
     - Dividir el código en varios archivos con export e import.

   ¿Por qué importa? En Angular, cada componente y cada servicio es
   una clase, y cada archivo importa lo que necesita de otros. Este
   módulo es tu primer contacto con esa forma de organizar el código.

   Archivos de este módulo:
     - app.js          (este archivo): usa la clase y las funciones.
     - estudiante.js   define y exporta la clase Estudiante.
     - utilidades.js   exporta funciones y una constante.

   Cómo estudiar este módulo: abre index.html con Live Server (los
   módulos NO funcionan abriendo el archivo con doble clic) y la
   consola (F12). Mira en index.html que este archivo se carga con
   type="module".
   ================================================================ */

/* ----------------------------------------------------------------
   1. IMPORTAR
   import va al inicio del archivo. Entre llaves se escriben los
   nombres exportados, y la ruta es relativa e incluye ".js".
   Observa la salida: el mensaje de utilidades.js aparece primero,
   porque los archivos importados se cargan antes que este.
   ---------------------------------------------------------------- */
import { Estudiante } from "./estudiante.js";
import { NOTA_MINIMA, formatearNota, obtenerEstado } from "./utilidades.js";

seccion("1. Importar");
console.log("Nota mínima importada:", NOTA_MINIMA);

/* ----------------------------------------------------------------
   2. CREAR OBJETOS CON NEW
   new Clase(…) ejecuta el constructor y devuelve un objeto nuevo,
   llamado instancia. Abre estudiante.js para ver la clase.
   ---------------------------------------------------------------- */
seccion("2. Crear objetos con new");

const ana = new Estudiante("Ana", "220123456", [4.5, 3.8]);
const luis = new Estudiante("Luis", "220654321");

console.log(ana);
console.log(luis);

/* ----------------------------------------------------------------
   3. USAR LOS MÉTODOS
   Cada objeto tiene los métodos de la clase y trabaja con SUS datos.
   ---------------------------------------------------------------- */
seccion("3. Usar los métodos");

ana.agregarNota(4.9);
luis.agregarNota(2.5);
luis.agregarNota(3.0);

const grupo = [ana, luis];

for (const estudiante of grupo) {
    const promedio = estudiante.calcularPromedio();
    console.log(
        `${estudiante.nombre}: ${formatearNota(promedio)} → ${obtenerEstado(promedio)}`,
    );
}

console.log("¿Ana aprobó?", ana.estaAprobado());

/* ----------------------------------------------------------------
   4. CADA MÓDULO TIENE SU PROPIO ESPACIO
   Lo que no se exporta no existe fuera de su archivo. Por ejemplo,
   mensajeInterno() de utilidades.js no se puede usar aquí.
   Las variables de este archivo tampoco son globales.
   ---------------------------------------------------------------- */
seccion("4. Alcance de los módulos");

console.log(
    "¿Existe mensajeInterno aquí?",
    typeof mensajeInterno !== "undefined",
);

/* ================================================================
   ⚠ ERRORES COMUNES
   - Abrir la página con doble clic (file://): los módulos se bloquean
     por seguridad (error de CORS). Usa Live Server.
   - Olvidar type="module" en el <script>:
     ✖ Cannot use import statement outside a module.
   - Omitir la extensión: "./estudiante" en lugar de "./estudiante.js".
   - Olvidar new: Estudiante("Ana") lanza un error.
   - Olvidar this dentro de los métodos: nombre en lugar de this.nombre.

   🔎 PARA PROFUNDIZAR
   - MDN · Clases:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Classes
   - MDN · Módulos:
     https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Modules
   - javascript.info · Clases: https://es.javascript.info/class
   - javascript.info · Módulos: https://es.javascript.info/modules-intro
   - Investiga: export default, herencia con extends y propiedades
     privadas con #.
   ================================================================ */
