/* ================================================================
   UTILIDAD DEL CURSO · consola.js
   ================================================================
   Este archivo NO es parte del tema de los módulos y no necesitas
   estudiarlo. Solo hace dos cosas:

     1. Copia en la página (dentro de <pre id="salida">) todo lo que
        se imprime con console.log, console.warn y console.error, para
        que puedas ver el resultado sin abrir las DevTools.
     2. Crea la función seccion("Título"), que imprime un título para
        separar los ejemplos de cada módulo.

   Todo sigue apareciendo en la consola del navegador (F12 → Console).
   Acostúmbrate a mirarla: es tu herramienta principal para programar.
   ================================================================ */

(function () {
    const original = {
        log: console.log.bind(console),
        warn: console.warn.bind(console),
        error: console.error.bind(console),
    };

    // Convierte cualquier valor en un texto parecido al de la consola.
    function formatear(valor, nivel = 0) {
        if (typeof valor === "string") {
            return nivel === 0 ? valor : `"${valor}"`;
        }
        if (typeof valor === "function") {
            return `ƒ ${valor.name || "anónima"}()`;
        }
        if (valor === null || typeof valor !== "object") {
            return String(valor);
        }
        if (valor instanceof Error) {
            return `${valor.name}: ${valor.message}`;
        }
        if (valor instanceof Element) {
            const id = valor.id ? `#${valor.id}` : "";
            const clases = valor.classList.length
                ? "." + [...valor.classList].join(".")
                : "";
            return `<${valor.tagName.toLowerCase()}${id}${clases}>`;
        }
        if (nivel > 3) {
            return Array.isArray(valor) ? "[…]" : "{…}";
        }
        if (Array.isArray(valor) || valor instanceof NodeList) {
            const prefijo =
                valor instanceof NodeList ? `NodeList(${valor.length}) ` : "";
            const items = [...valor].map((item) => formatear(item, nivel + 1));
            return `${prefijo}[${items.join(", ")}]`;
        }
        const nombreClase =
            valor.constructor && valor.constructor.name !== "Object"
                ? valor.constructor.name + " "
                : "";
        const pares = Object.entries(valor).map(
            ([clave, v]) => `${clave}: ${formatear(v, nivel + 1)}`,
        );
        return `${nombreClase}{ ${pares.join(", ")} }`;
    }

    function escribir(tipo, valores) {
        const salida = document.querySelector("#salida");
        if (!salida) {
            return;
        }
        const linea = document.createElement("span");
        linea.className = `linea linea-${tipo}`;
        linea.textContent = valores.map((v) => formatear(v)).join(" ");
        salida.append(linea);
    }

    console.log = (...valores) => {
        original.log(...valores);
        escribir("log", valores);
    };
    console.warn = (...valores) => {
        original.warn(...valores);
        escribir("warn", valores);
    };
    console.error = (...valores) => {
        original.error(...valores);
        escribir("error", ["✖", ...valores]);
    };

    // Errores que detienen el programa (por ejemplo, un error de escritura).
    window.addEventListener("error", (evento) => {
        escribir("error", [`✖ ${evento.message}`]);
    });
    window.addEventListener("unhandledrejection", (evento) => {
        escribir("error", [`✖ ${evento.reason}`]);
    });

    // seccion("Título") imprime un título para separar los ejemplos.
    window.seccion = (titulo) => {
        original.log(`\n%c${titulo}`, "font-weight: bold; color: #6000af;");
        escribir("titulo", [titulo]);
    };
})();
