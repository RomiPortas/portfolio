# Romi — Portfolio

El proyecto utiliza archivos HTML independientes, hojas de estilo CSS y recursos locales. No requiere JavaScript, Node.js, herramientas de compilación ni servidor local para visualizarse.

---

## Cómo visualizar el proyecto

1. Descargá o cloná el repositorio.
2. Abrí la carpeta del proyecto.
3. Hacé doble clic en index.html para visualizar la versión en inglés.
4. Para visualizar la versión en español, abrí es/index.html.

También podés abrir la carpeta en Visual Studio Code y trabajar directamente sobre los archivos HTML y CSS.

---

## Estructura de carpetas

```text
portfolio-html-css/
├── index.html                  # Inicio (Inglés)
├── pages/
│   ├── work.html               # Proyectos (Inglés)
│   ├── about.html              # Sobre mí (Inglés)
│   ├── contact.html            # Contacto (Inglés)
│   ├── ecolors.html            # Caso de estudio eColors (Inglés)
│   ├── add-on.html             # Caso de estudio Add-On (Inglés)
│   └── ebrou.html              # Caso de estudio eBROU (Inglés)
├── es/
│   ├── index.html              # Inicio (Español)
│   └── pages/
│       ├── work.html           # Proyectos (Español)
│       ├── about.html          # Sobre mí (Español)
│       ├── contact.html        # Contacto (Español)
│       ├── ecolors.html        # Caso de estudio eColors (Español)
│       ├── add-on.html         # Caso de estudio Add-On (Español)
│       └── ebrou.html          # Caso de estudio eBROU (Español)
├── css/
│   └── styles.css              # Sistema de diseño y estilos responsive
├── assets/
│   ├── images/                 # Imágenes de los proyectos (.jpg)
│   ├── icons/                  # Iconos y favicon.ico
│   └── fonts/                  # Fuentes locales y configuración tipográfica
└── README.md
```

---

## Tipografías y recursos locales

El proyecto usa las siguientes tipografías: **Instrument Serif**, **DM Sans**, and **JetBrains Mono**. Las fuentes están almacenadas en `assets/fonts/` y se cargan mediante `assets/fonts/fonts.css` (importado desde `css/styles.css`). No se usan servicios externos ni CDN para cargar las tipografías.

---

## Funcionalidades y consideraciones técnicas

Esta versión utiliza exclusivamente HTML y CSS. Algunas funcionalidades de la versión original fueron adaptadas o simplificadas:

1. **Modo claro y oscuro**: implementado mediante un checkbox y CSS, utilizando :has(). La selección del tema se restablece al navegar entre páginas.
2. **Menú de navegación móvil**: implementado mediante un checkbox y CSS, sin necesidad de JavaScript.
3. **Selector de idioma**: permite navegar entre las versiones en inglés y español mediante enlaces HTML independientes.
4. **Cursor personalizado**: omitido. Se utiliza el cursor nativo del navegador. Se conservan las animaciones de las tarjetas de proyectos.
5. **Navegación al desplazarse**: el encabezado permanece fijo en la parte superior, con un efecto sutil de transparencia y desenfoque.
6. **Animaciones de entrada**: el contenido permanece visible desde la carga inicial. Se conservan las animaciones de entrada de página y las transiciones CSS.
7. **Barra de progreso de lectura**: implementada mediante CSS y animation-timeline: scroll(). Su funcionamiento depende de la compatibilidad del navegador.
8. **Navegación entre secciones**: los enlaces internos funcionan mediante anclas HTML, pero el resaltado automático de la sección activa fue omitido.
9. **Botón para volver al inicio**: implementado mediante un enlace HTML con desplazamiento suave.
10. **Formulario de contacto**: utiliza el protocolo mailto: para abrir el cliente de correo del usuario.
11. **Año de copyright**: establecido manualmente en el HTML y actualizable cuando corresponda.
