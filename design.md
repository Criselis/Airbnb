# Especificaciones de Diseño y Arquitectura

## Enfoque de Diseño
- **Mobile-First:** El diseño debe iniciar pensando en un ancho de pantalla de `375px`. A partir del breakpoint de `768px` (md en Tailwind), la interfaz se adaptará para aprovechar el espacio en escritorio (por ejemplo, expandiendo la cuadrícula a múltiples columnas).
- **Estilos:** Se utilizará de manera exclusiva **Tailwind CSS**. Queda estrictamente prohibido el uso de librerías de componentes preconstruidas (MUI, Ant Design, Chakra, shadcn, etc.). Todo se construirá con clases utilitarias.

## Reglas de Arquitectura
- **Responsabilidad Única:** Cada componente de React debe estar enfocado en hacer una sola cosa bien.
- **Tamaño de Componentes:** Ningún componente debe superar las ~80 líneas de código (JSX + lógica). Si el componente crece, debe dividirse en componentes más pequeños.
- **Componentes Funcionales:** Se utilizarán exclusivamente componentes funcionales (`const`) con hooks. No se permite el uso de componentes de clase.
- **Estructura de Carpetas:**
  - `/app`: Configuración de rutas (App Router de Next.js).
  - `/components`: Componentes reutilizables.
  - `/types`: Definiciones de interfaces TypeScript.

## Interacciones y Estado
- **Navegación:** Toda navegación interna debe usar el componente `<Link>` de Next.js para asegurar una experiencia de Single Page Application sin recargas de página completas. No usar `<a href="...">`.
- **Manejo de Estado (`useState`):**
  - Texto del buscador.
  - Categoría activa en los filtros.
  - Criterio de ordenación de resultados.
  - Índice actual en la galería de fotos.
  - Cantidad de huéspedes seleccionada.
- **Efectos y Carga (`useEffect`):**
  - Simulación de carga de datos inicial (con `setTimeout` de ~1s) en la página de inicio y detalle para renderizar los *loaders* o *skeletons* de forma realista.