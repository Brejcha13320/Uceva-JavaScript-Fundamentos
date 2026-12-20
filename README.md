# Guía práctica de JavaScript · Programación Web 1

Material de estudio de JavaScript del curso **Programación Web 1** de la Facultad de Ingeniería de la **Unidad Central del Valle del Cauca (UCEVA)**.

Aquí encontrarás los módulos que se trabajan en clase, con el código comentado para que puedas repasarlos a tu ritmo, el taller que debes entregar y los ejercicios que se resuelven en clase.

## Contenido

```
JS-Practica/
├── index.html                          Página de inicio de la guía
├── Modules/
│   ├── utils/                          Utilidades de las páginas (no son tema de estudio)
│   ├── 01-variables-tipos/
│   ├── 02-operadores-conversion/
│   ├── 03-textos/
│   ├── 04-condicionales/
│   ├── 05-bucles/
│   ├── 06-funciones/
│   ├── 07-arrays/
│   ├── 08-objetos/
│   ├── 09-metodos-arrays/
│   ├── 10-spread-desestructuracion/
│   ├── 11-clases-modulos/
│   ├── 12-dom/
│   ├── 13-eventos/
│   ├── 14-asincronia-fetch/
└── Tasks/
    ├── taller/                         Taller evaluable: enunciado y plantilla
    │   ├── index.html
    │   └── plantilla/
    └── clase/                          Ejercicios para resolver en clase (no evaluables)
```

Cada carpeta de módulo tiene:

- `index.html`: la página del módulo, con la salida del programa.
- `app.js`: el código, con toda la explicación en comentarios.

## Módulos

| #   | Módulo                                                                                    | Lo esencial                                             |
| --- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 1   | [Variables y tipos de datos](Modules/01-variables-tipos/index.html)                       | console.log, const, let, tipos, typeof                  |
| 2   | [Operadores y conversión de tipos](Modules/02-operadores-conversion/index.html)           | Aritméticos, ===, &&,                                   |     | , Number(), NaN, truthy/falsy |
| 3   | [Textos y template literals](Modules/03-textos/index.html)                                | Template literals, métodos de texto, formato de precios |
| 4   | [Condicionales](Modules/04-condicionales/index.html)                                      | if, else if, ternario, switch                           |
| 5   | [Bucles](Modules/05-bucles/index.html)                                                    | for, while, for...of, acumuladores                      |
| 6   | [Funciones](Modules/06-funciones/index.html)                                              | Parámetros, return, funciones flecha, callbacks         |
| 7   | [Arrays](Modules/07-arrays/index.html)                                                    | Índices, push, pop, includes, recorrer                  |
| 8   | [Objetos y JSON](Modules/08-objetos/index.html)                                           | Propiedades, arrays de objetos, Object.entries, JSON    |
| 9   | [Métodos de arrays](Modules/09-metodos-arrays/index.html)                                 | forEach, map, filter, find, some, reduce                |
| 10  | [Referencias, spread y desestructuración](Modules/10-spread-desestructuracion/index.html) | Referencias, ..., desestructuración, ?. y ??            |
| 11  | [Clases y módulos](Modules/11-clases-modulos/index.html)                                  | class, constructor, new, export, import                 |
| 12  | [El DOM: seleccionar y modificar](Modules/12-dom/index.html)                              | querySelector, textContent, classList, createElement    |
| 13  | [Eventos](Modules/13-eventos/index.html)                                                  | click, input, change, submit, preventDefault            |
| 14  | [Asincronía y fetch](Modules/14-asincronia-fetch/index.html)                              | setTimeout, async/await, fetch, try/catch               |

- **Módulos 1 a 11:** el lenguaje. Se trabajan con la consola.
- **Módulos 12 a 14:** JavaScript en la página: DOM, eventos y carga de datos.

Recorre los módulos en orden: cada uno se apoya en los anteriores.

## Cómo estudiar cada módulo

Abre la página del módulo en el navegador y su `app.js` en VS Code. Los comentarios explican **por qué** se escribe cada línea, no solo qué escribir. El mejor ejercicio es cambiar un valor, guardar y observar qué pasa en la consola.

Al final de cada `app.js` hay dos apartados:

- **⚠ Errores comunes:** lo que más falla al empezar.
- **🔎 Para profundizar:** recursos y temas para investigar por tu cuenta.

## Cómo usarlo

1. Clona el repositorio o descarga el ZIP.
2. Abre la carpeta `JS-Practica` en [Visual Studio Code](https://code.visualstudio.com/).
3. Instala la extensión **Live Server**.
4. Abre el `index.html` de un módulo con clic derecho → _Open with Live Server_. Los módulos 11 (import/export) y 14 (fetch) **solo** funcionan así: abiertos con doble clic, el navegador los bloquea.
5. Abre la consola del navegador con `F12` → _Console_. La salida también aparece al final de cada página.

La carpeta `Modules/utils` contiene `consola.js`, que copia en la página lo que se imprime en la consola y define la función `seccion()`, y `styles.css`, con estilos comunes. No hace falta estudiarlos.

## Taller y ejercicios en clase

- En [`Tasks/taller`](Tasks/taller/index.html) está el **taller evaluable**: 15 ejercicios organizados en cinco bloques, en el mismo orden de los módulos. Cada ejercicio practica un tema por separado y se resuelve en su propio archivo de la carpeta `plantilla`, que se copia al repositorio de cada grupo. Allí encontrarás los enunciados, los estándares de ramas y commits, la publicación en GitHub Pages, la forma de entrega y la rúbrica.
- En [`Tasks/clase`](Tasks/clase/index.html) hay cinco ejercicios de lógica, arrays y objetos, de menor a mayor dificultad, que se resuelven en clase con el docente. No hacen parte del taller.

## Requisitos de conexión

Las páginas usan [Pico CSS](https://picocss.com/) desde un CDN para darles formato de lectura. Sin internet, el código funciona igual, pero las páginas se ven sin estilos.

## Convenciones

- Nombres de archivos y carpetas en minúsculas, sin espacios ni tildes.
- Variables y funciones en camelCase; clases en PascalCase.
- `const` por defecto, `let` si el valor cambia y nunca `var`; comparaciones con `===`.
- Código indentado con 4 espacios.

## Recursos

- [MDN Web Docs: JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)
- [javascript.info en español](https://es.javascript.info/)
- [freeCodeCamp en español](https://www.freecodecamp.org/espanol/)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/): API de prueba para practicar con `fetch`

## Créditos

- Favicon: logo de JavaScript de la comunidad, creado por Christopher Williams para JSConf ([voodootikigod/logo.js](https://github.com/voodootikigod/logo.js)), bajo licencia MIT. Ver `LICENSE-logo-js.txt`.

## Autor

Jesus David Mejia Vergara · Docente de Programación Web 1 · Facultad de Ingeniería, UCEVA.
